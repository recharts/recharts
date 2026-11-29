import{r as f,R as e}from"./iframe-bB0cDTBL.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-CsyQIgoD.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DqbCFDXz.js";import{C as k}from"./ComposedChart-ChizXbWF.js";import{X as K}from"./XAxis-Dl1ifIq_.js";import{L as v}from"./Legend-o-l1r3zD.js";import{B as a}from"./Bar-CvQ0W3QT.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DoG-0kKT.js";import"./get-CjriyByo.js";import"./Label-CxyjnMJs.js";import"./Text-VDNWFpGD.js";import"./ZIndexLayer-vJw3oKKK.js";import"./index-CHO8p4-G.js";import"./index-CWtCAmdX.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-C2Grm3A1.js";import"./redux-toolkit.esm-DhncJqI1.js";import"./axisSelectors-DAJSnSeY.js";import"./diverging-DuzC7WEz.js";import"./CartesianAxis-VLF3XgcJ.js";import"./Layer-DcmsiV0T.js";import"./types-2sSXk3IX.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BECU31Wn.js";import"./index-B2eoqpMC.js";import"./index-D8txxe3A.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-DKF0IyS0.js";import"./index-BPvqFQtx.js";import"./fillDefinitions-DmEKbtFd.js";import"./CartesianChart-EQ03atCx.js";import"./chartDataContext-v2ZKgwDn.js";import"./CategoricalChart-BPcSteSz.js";import"./Symbols-Bmuy6sQw.js";import"./symbol-DJVxO0G5.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-DhpLyKeb.js";import"./uniqBy-T_eM-QO9.js";import"./iteratee-VEStcReI.js";import"./isArguments-yB-y1yaH.js";import"./dataEntryStyles-B5TcromY.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-BOwWkuzP.js";import"./useAnimationId-ByOqcYdd.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BlQiRRa5.js";import"./tooltipContext-BspzrQPp.js";import"./ErrorBarContext-hRXcl-UW.js";import"./activeStyles-DTgxlq63.js";import"./SetGraphicalItem-D8saqWML.js";import"./getZIndexFromUnknown-Cta2j164.js";import"./useEffectiveDataKey-B4n_7t5x.js";import"./omit-Bv8QKRw2.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: () => {
    const allKeys = Object.keys(pageData[0]);
    const [activeKeys, setActiveKeys] = useState(allKeys);

    /*
     * Toggles displayed bars when clicking on a legend item
     */
    const handleLegendClick: ComponentProps<typeof Legend>['onClick'] = (e: any) => {
      const key: string = e.dataKey;
      setActiveKeys(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]);
    };
    return <>
        <h4>
          Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if
          \`includeHidden\`
        </h4>
        <ResponsiveContainer width="100%" height={500}>
          <ComposedChart data={pageData}>
            <XAxis dataKey="name" scale="band" />
            <YAxis includeHidden />
            <Legend onClick={handleLegendClick} />
            <Bar dataKey="pv" fill="blue" hide={!activeKeys.includes('pv')} />
            <Bar dataKey="amt" fill="green" hide={!activeKeys.includes('amt')} />
          </ComposedChart>
        </ResponsiveContainer>
      </>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,He as __namedExportsOrder,Ye as default};
