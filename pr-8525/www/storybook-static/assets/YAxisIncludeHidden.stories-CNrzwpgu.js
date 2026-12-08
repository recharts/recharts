import{r as f,R as e}from"./iframe-OnGNXNpF.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-nEAsQ4J5.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-upk2XjN2.js";import{C as k}from"./ComposedChart-47NGDaT1.js";import{X as K}from"./XAxis-D0cP5PBB.js";import{L as v}from"./Legend-BaT3dS5U.js";import{B as a}from"./Bar-DR7PhQ1Y.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C6oxPH7I.js";import"./get-DleaNqK5.js";import"./Label-CSU88JvP.js";import"./Text-CewVZyi-.js";import"./ZIndexLayer-D6pSLaUT.js";import"./index-anwWy69S.js";import"./index-BMkiwq5D.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-ph5HESAC.js";import"./redux-toolkit.esm-CDKLcMHP.js";import"./axisSelectors-kWmzHYbs.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BKYWkhUB.js";import"./Layer-DvPOx4bo.js";import"./types-C11mSzgp.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-ge2BRVMi.js";import"./index-DW2Q9qIV.js";import"./index-C6_4ZuJ6.js";import"./tags-DEgQpUev.js";import"./RechartsWrapper-cLd8lRxO.js";import"./index-Fiqb7I2J.js";import"./fillDefinitions-BSxqa574.js";import"./CartesianChart-C_l9rPsS.js";import"./chartDataContext-BcUK3_6S.js";import"./CategoricalChart-Dz02l8m5.js";import"./Symbols-Bzuwa3nx.js";import"./symbol-CKJBqgZX.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./dataEntryStyles-Cb4Vch6c.js";import"./Rectangle-CF7WMIgy.js";import"./useAnimationId-DyVGMYGA.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-bnqNfNJQ.js";import"./tooltipContext-C2fjZ1I_.js";import"./ErrorBarContext-D1Cyx5De.js";import"./activeStyles-CvUjdjx4.js";import"./SetGraphicalItem-DklTBJsI.js";import"./getZIndexFromUnknown-CyxtLBY8.js";import"./useEffectiveDataKey-CBAo8wpW.js";import"./omit-CbSZfQrg.js";import"./isArguments-DzvjNz4R.js";import"./toFinite-C8RTRdg6.js";const be={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ye=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Ye as __namedExportsOrder,be as default};
