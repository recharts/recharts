import{r as f,R as e}from"./iframe-B4e8_k8Z.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-Dm54rH_o.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CdlBxSeW.js";import{C as k}from"./ComposedChart-CHmLa6XG.js";import{X as K}from"./XAxis-BYsLajHC.js";import{L as v}from"./Legend-BylZXJfD.js";import{B as a}from"./Bar-DuK6hieH.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BgemFMKB.js";import"./get-cmkoey9f.js";import"./Label-DK8EA1j0.js";import"./Text-0crEHsOY.js";import"./ZIndexLayer-CBibagxX.js";import"./index-iIR_zHwd.js";import"./index-DpFMyQ87.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-6whLT6Mp.js";import"./redux-toolkit.esm-Dhm7iTLn.js";import"./axisSelectors-Br9S66F8.js";import"./diverging-C5NX7GHh.js";import"./CartesianAxis-CqyG1uVc.js";import"./Layer-Ba4bblTP.js";import"./types-efI9PxDn.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BCxo11J8.js";import"./index-CcYi9a6Y.js";import"./index-D96XhJbk.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-CKHh1376.js";import"./index-D2WG-wpD.js";import"./fillDefinitions-D5qW5ZdU.js";import"./CartesianChart-HAClk8o5.js";import"./chartDataContext-CxatgtEH.js";import"./CategoricalChart-BE7flgFR.js";import"./Symbols-DQ_wxBQu.js";import"./symbol-Bkvv5tWw.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-C_16YJ9-.js";import"./uniqBy-CLE_7zQF.js";import"./iteratee-BEJbGocR.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-DYAHFhb6.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-DdgYYmhH.js";import"./useAnimationId-Dm8jPfkV.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D-JFQi7z.js";import"./tooltipContext-CTzhD-1U.js";import"./ErrorBarContext-CmEF10v0.js";import"./activeStyles-BzeVopT9.js";import"./SetGraphicalItem-CE_nEu8n.js";import"./getZIndexFromUnknown-CTjXmqCX.js";import"./useEffectiveDataKey-txqzgvTQ.js";import"./useZoomAwareAnimation-B2_tsgt1.js";import"./omit-BxknRCDU.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
