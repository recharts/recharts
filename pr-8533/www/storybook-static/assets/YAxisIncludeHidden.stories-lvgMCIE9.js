import{r as f,R as e}from"./iframe-B-V58is5.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-CJDQjdtJ.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CAV3oWw7.js";import{C as k}from"./ComposedChart-C2v7FanK.js";import{X as K}from"./XAxis-lvsf776u.js";import{L as v}from"./Legend-Cm96wtWi.js";import{B as a}from"./Bar-BrHSIZdU.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Btxs2YTM.js";import"./get-DleaNqK5.js";import"./Label-DGDfwhds.js";import"./Text-Ts1WnO2x.js";import"./ZIndexLayer-rQY6Uf3k.js";import"./index-GVNtTVVW.js";import"./index-BFXpDljf.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-miXdMj3J.js";import"./redux-toolkit.esm-Cp9IX2Zg.js";import"./axisSelectors-BfBDUKvf.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-O2-fFzcH.js";import"./Layer-C_cS4bYV.js";import"./types-Cflv2m62.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BsCZstQ_.js";import"./index-BMVmFOX5.js";import"./index-Bq6spHqV.js";import"./tags-DEgQpUev.js";import"./RechartsWrapper-UiBj3DHa.js";import"./index-Bjw6iaOh.js";import"./fillDefinitions-CG9jMRiW.js";import"./CartesianChart-CewrGy0w.js";import"./chartDataContext-CsQLPS3w.js";import"./CategoricalChart-DgVbShgo.js";import"./Symbols-BBqAkQU2.js";import"./symbol-DUmGgNXq.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./dataEntryStyles-BRQlwXs9.js";import"./Rectangle-vR5SgUIL.js";import"./useAnimationId-seCtbb7_.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DL5-XE7B.js";import"./tooltipContext-DbuvMO_b.js";import"./ErrorBarContext-PaS8LAiF.js";import"./activeStyles-Bi2q7YwG.js";import"./SetGraphicalItem-CS_QjJgg.js";import"./getZIndexFromUnknown-BAIZNMdg.js";import"./useEffectiveDataKey-Bzmv3ucO.js";import"./useZoomAwareAnimation-CCYGuuR0.js";import"./omit-DZUHbiNQ.js";import"./isArguments-DzvjNz4R.js";import"./toFinite-C8RTRdg6.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
