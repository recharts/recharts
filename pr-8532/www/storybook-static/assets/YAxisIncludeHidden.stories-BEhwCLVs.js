import{r as f,R as e}from"./iframe-BvGHkup2.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-CxhotR8h.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BINtkx3K.js";import{C as k}from"./ComposedChart-BlVa1U95.js";import{X as K}from"./XAxis-BKw4eDhf.js";import{L as v}from"./Legend-DOtKB8nJ.js";import{B as a}from"./Bar-D6Dw145N.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BZ4U9fE9.js";import"./get-DleaNqK5.js";import"./Label-9aD-kQ5V.js";import"./Text-BZdRNPF_.js";import"./ZIndexLayer-4HYabSFe.js";import"./index-C0nwlgRz.js";import"./index-C8F4uwsw.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BhwwkUxx.js";import"./redux-toolkit.esm-CBK8kW52.js";import"./axisSelectors-BJT7H4_l.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CK2s0UM9.js";import"./Layer-CJy1a1aZ.js";import"./types-BceUJtiK.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-B_FuVosc.js";import"./index-DieDnYAF.js";import"./index-CNz-YkFC.js";import"./tags-DEgQpUev.js";import"./RechartsWrapper-BGXi_px_.js";import"./index-B4baU4AU.js";import"./fillDefinitions-C3Faix98.js";import"./CartesianChart-eNtA-rs3.js";import"./chartDataContext-d6N_KQt-.js";import"./CategoricalChart-DSb1brjI.js";import"./Symbols-lF5ALsrd.js";import"./symbol-DdpJzpT-.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./dataEntryStyles-BUAx3jRf.js";import"./Rectangle-OqJUGBP-.js";import"./useAnimationId-0S5hWBb2.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CZ0umqyj.js";import"./tooltipContext-rh8j16up.js";import"./ErrorBarContext-D1YywajL.js";import"./activeStyles-BrxISjQj.js";import"./SetGraphicalItem-B4pxlTWY.js";import"./getZIndexFromUnknown-BFD01Gdm.js";import"./useEffectiveDataKey-JZPsWZop.js";import"./omit-DbKMnj29.js";import"./isArguments-DzvjNz4R.js";import"./toFinite-C8RTRdg6.js";const be={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ye=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
