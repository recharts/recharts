import{r as f,R as e}from"./iframe-1EwxExYG.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-BkejXiMU.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CfzkqTYc.js";import{C as k}from"./ComposedChart-B_0Fa1W0.js";import{X as K}from"./XAxis-Cqv4d4Rf.js";import{L as v}from"./Legend-D-3UQ1qh.js";import{B as a}from"./Bar-C-qSKcA4.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BOx579pB.js";import"./get-DkFe6FfX.js";import"./Label-BtYmWQnM.js";import"./Text-Ci-cAyO3.js";import"./ZIndexLayer-DV9YueHF.js";import"./index-DyQgmsap.js";import"./index-Dw5vzQ6z.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DKlZp7oG.js";import"./redux-toolkit.esm-BySMXMQF.js";import"./axisSelectors-DPmkpgGI.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-Ds_zISH2.js";import"./tags-1ets24TJ.js";import"./Layer-9ucCtfHL.js";import"./types-BMC1dAen.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BTJxt3TW.js";import"./index-VXkJxkjw.js";import"./index-DgKx2zG7.js";import"./RechartsWrapper-BS79IF9X.js";import"./index-0Xawwcy8.js";import"./fillDefinitions-BCF3ieOA.js";import"./CartesianChart-Cqfi4l_c.js";import"./chartDataContext-Sh0f6IqM.js";import"./CategoricalChart-BRvAT8vI.js";import"./Symbols-C5UV3tUC.js";import"./symbol-DHgLlUwe.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DqyURduo.js";import"./Rectangle-BmlDbfZP.js";import"./useAnimationId-XILBT6Lg.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-zgPHoMVM.js";import"./tooltipContext-C47Lp-D2.js";import"./ErrorBarContext-CkqfaLF4.js";import"./activeStyles-Bph5Pxuv.js";import"./SetGraphicalItem-xYY_mKWZ.js";import"./getZIndexFromUnknown-jOtDmG7M.js";import"./useEffectiveDataKey-DjYU1aKU.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Ee as __namedExportsOrder,xe as default};
