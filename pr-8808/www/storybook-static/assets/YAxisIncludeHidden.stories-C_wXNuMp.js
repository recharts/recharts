import{r as f,R as e}from"./iframe-Bgj4at4F.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-spnfPfQo.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-u8ZIlwen.js";import{C as k}from"./ComposedChart-BnWG3TGS.js";import{X as K}from"./XAxis-CJNLUuJp.js";import{L as v}from"./Legend-DBBbwYVU.js";import{B as a}from"./Bar-rck7Wukl.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DAyv3K1w.js";import"./get-DkFe6FfX.js";import"./Label-C67ytEcV.js";import"./Text-ff-xIzoB.js";import"./ZIndexLayer-UOpz8Qct.js";import"./index-DYk5A3D5.js";import"./index-BjyijXbq.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-C6sbGXlA.js";import"./redux-toolkit.esm-BACapvj0.js";import"./axisSelectors-DN6JPRO7.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-DFaOu9x3.js";import"./tags-1ets24TJ.js";import"./Layer-CMxgPNq9.js";import"./types-DJkedUzp.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DbQ_tojj.js";import"./index-yaoyW1mg.js";import"./index-BQeuJ9cU.js";import"./RechartsWrapper-BEZ-Wmag.js";import"./index-mpV7nhNA.js";import"./fillDefinitions-BrNxpnxz.js";import"./CartesianChart-BTUitnaf.js";import"./chartDataContext-CN1ytR4V.js";import"./CategoricalChart-BbQRJscl.js";import"./Symbols-BNDoJlWQ.js";import"./symbol-CGN_RRTw.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BXFG5mdI.js";import"./Rectangle-Cy6dRTpq.js";import"./useAnimationId-CtRPExwq.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CjU5FxJ9.js";import"./tooltipContext-BaVSwehc.js";import"./ErrorBarContext-DgfjeAvq.js";import"./activeRowSelectors-BuzfEaa_.js";import"./activeStyles-CoDN-nuA.js";import"./SetGraphicalItem-L6OcSY8l.js";import"./getZIndexFromUnknown-DsDmtvR2.js";import"./useEffectiveDataKey-B2nzJqqd.js";import"./zoomAnimationRegistry-D07PK0xZ.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
