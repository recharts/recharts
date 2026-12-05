import{r as f,R as e}from"./iframe-C1pyCcch.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-VH3un6KO.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-C1Rae6p_.js";import{C as k}from"./ComposedChart-hvl3RjCO.js";import{X as K}from"./XAxis-DbGKR5lJ.js";import{L as v}from"./Legend-BoEXGDgE.js";import{B as a}from"./Bar-BGFa7MO2.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B9BYL8n2.js";import"./get-cmkoey9f.js";import"./Label-D3sKffMs.js";import"./Text-DjKep7uN.js";import"./ZIndexLayer-6aXinCzo.js";import"./index-DdM3JE5G.js";import"./index-6DTGJq-f.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CJHjZ6_1.js";import"./redux-toolkit.esm-DTYrOhyA.js";import"./axisSelectors-DmJv5GRZ.js";import"./diverging-BgGxxXYf.js";import"./CartesianAxis-C6DwUoyV.js";import"./Layer-5cMTCIQJ.js";import"./types-DaZ4GUcu.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DSXOejuw.js";import"./index-ewBaUhQx.js";import"./index-Dv59JsV_.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-Db61tT9C.js";import"./index-mEALMvEY.js";import"./fillDefinitions-PVivm0Ye.js";import"./CartesianChart-D_dG8ovf.js";import"./chartDataContext-1Yfghd8A.js";import"./CategoricalChart-wnpAiOSE.js";import"./Symbols-DRQa9dOI.js";import"./symbol-BqThsJOl.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-R27AfW-j.js";import"./uniqBy-BRNjVREl.js";import"./iteratee-CCe2yW3b.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-D53-tWl_.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-AxZLOgkJ.js";import"./useAnimationId-DVsXdOj1.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CyGHN45S.js";import"./tooltipContext-DNjw-x5-.js";import"./ErrorBarContext-DOVXvIf5.js";import"./activeStyles-cmFRM3YF.js";import"./SetGraphicalItem-Bg0pJjJC.js";import"./getZIndexFromUnknown-C1Wgti-i.js";import"./useEffectiveDataKey-D04ka6FV.js";import"./useZoomAwareAnimation-CSft-vj7.js";import"./omit-dQA-ERYG.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Le as __namedExportsOrder,He as default};
