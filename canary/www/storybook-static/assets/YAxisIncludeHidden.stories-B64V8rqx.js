import{r as f,R as e}from"./iframe-BgDnY-4U.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-CzvmV4u_.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CNsB_bQ2.js";import{C as k}from"./ComposedChart-BvGR_CTa.js";import{X as K}from"./XAxis-vdbyRxt7.js";import{L as v}from"./Legend-CSKnVSCR.js";import{B as a}from"./Bar-DXzfWNTi.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bt_rqRNe.js";import"./get-DkFe6FfX.js";import"./Label-BXw6EKy4.js";import"./Text-B7azt9FA.js";import"./ZIndexLayer-CAwjoRZG.js";import"./index-BFblmrJA.js";import"./index-dTGWfDUg.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Dgvd0dNr.js";import"./redux-toolkit.esm-DSTn5yfj.js";import"./axisSelectors-CiBQHqH8.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-Da0r4sSG.js";import"./tags-1ets24TJ.js";import"./Layer-Cj0A-cyg.js";import"./types-CeR6UTdP.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CChtkaNs.js";import"./index-B0S4dPM4.js";import"./index-y4Ce3nEj.js";import"./RechartsWrapper-r32EpNI5.js";import"./index-DjowfuhF.js";import"./fillDefinitions-CqJfMZvl.js";import"./CartesianChart-CIyMvx6g.js";import"./chartDataContext-BRD_E9V8.js";import"./CategoricalChart-C9ZTB9uw.js";import"./Symbols-BrPUXjhl.js";import"./symbol-CIUdBiAE.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-U993qWWt.js";import"./Rectangle-Dn-gR98H.js";import"./useAnimationId-DB0L03wD.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DMOAQp0g.js";import"./tooltipContext-BOgBpmkm.js";import"./ErrorBarContext-D0ka25g1.js";import"./activeRowSelectors-C6V5UMU8.js";import"./activeStyles-J62vMZ_Z.js";import"./SetGraphicalItem-eJ-0L7eC.js";import"./getZIndexFromUnknown-zEXbPsEs.js";import"./useEffectiveDataKey-BQeHO61N.js";import"./zoomAnimationRegistry-BnHfTbqA.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
