import{r as f,R as e}from"./iframe-BOQ4TPPn.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-DFNOkMwb.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BTa5LeHk.js";import{C as k}from"./ComposedChart-DL54wuyB.js";import{X as K}from"./XAxis-CGSzTTtO.js";import{L as v}from"./Legend-Bz5Rae_w.js";import{B as a}from"./Bar-B1ksRr4u.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DUBwQStk.js";import"./get-cmkoey9f.js";import"./Label-Ck8stOM6.js";import"./Text-G7hz2re4.js";import"./ZIndexLayer-srvUwcH0.js";import"./index-Bzyb_NHg.js";import"./index-BrEPFNzL.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-6r38Ws7A.js";import"./redux-toolkit.esm-BjkwW_iT.js";import"./axisSelectors-nnGwhWra.js";import"./diverging-WBXXbIn7.js";import"./CartesianAxis-BHotDXJL.js";import"./Layer-JDHvRsHA.js";import"./types-BLm7htka.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Bz85f47y.js";import"./index-DEeDddOa.js";import"./index-BAyqBD0R.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-D-zyLTwy.js";import"./index-Cc2LeP19.js";import"./fillDefinitions-0CZ5pJHy.js";import"./CartesianChart-B_jRyQVD.js";import"./chartDataContext-DJEvXhDS.js";import"./CategoricalChart-BnjRqHud.js";import"./Symbols-D97IrPCq.js";import"./symbol-IQWT26E8.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BASfHyHM.js";import"./uniqBy-B1WFxggm.js";import"./iteratee-BuGllaNP.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-Bq0CGuel.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-JfDamb53.js";import"./useAnimationId-CoUkvj67.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BxPwYRdg.js";import"./tooltipContext-AUt5b40v.js";import"./ErrorBarContext-BKBLU3lK.js";import"./activeStyles-iQSuByAb.js";import"./SetGraphicalItem-BZDS-5ZE.js";import"./getZIndexFromUnknown-BVjdHnix.js";import"./useEffectiveDataKey-1POVgpGG.js";import"./useZoomAwareAnimation-DVEVFpEb.js";import"./omit-CWaiX0d6.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
