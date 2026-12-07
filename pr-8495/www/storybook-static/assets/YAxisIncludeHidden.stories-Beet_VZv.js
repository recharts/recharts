import{r as f,R as e}from"./iframe-BKG3IGmU.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-b_5vIx0u.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-muxjTWyS.js";import{C as k}from"./ComposedChart-ByJxo8t2.js";import{X as K}from"./XAxis-B5HdvtZu.js";import{L as v}from"./Legend-DkRvAfRR.js";import{B as a}from"./Bar-DUtOYRLQ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BznPM1yS.js";import"./get-cmkoey9f.js";import"./Label-DCIHdWzd.js";import"./Text-OP8d_JFQ.js";import"./ZIndexLayer-Cp4ldQ6c.js";import"./index-D6RSzI5B.js";import"./index-BO7VjlVB.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BbIzVJ1B.js";import"./redux-toolkit.esm-D4Tky7bp.js";import"./axisSelectors-BeP6d98G.js";import"./diverging-Bf5_EXdR.js";import"./CartesianAxis-DNcVDmK5.js";import"./Layer-DHuwBt0R.js";import"./types-D1dKzUUc.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-lbS77qPA.js";import"./index-8qcrPpx6.js";import"./index-Da34f8Un.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-DqXjjjN8.js";import"./index-yE-Zlu3u.js";import"./fillDefinitions-ClzbvhSb.js";import"./CartesianChart-B5veG1C9.js";import"./chartDataContext-B25Hmun2.js";import"./CategoricalChart-CGuFzncm.js";import"./Symbols-Dlh_U96u.js";import"./symbol-DNQdEbb8.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BH5lqBZ4.js";import"./uniqBy-855hGMhE.js";import"./iteratee-CBdsj_KZ.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-DHIXxxSg.js";import"./Rectangle-BnzB9Gfe.js";import"./useAnimationId-4l8SdTTY.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-OI8AIqOn.js";import"./tooltipContext-IGF6ED_4.js";import"./ErrorBarContext-CZfbLzd7.js";import"./activeStyles-CtmJXYl3.js";import"./SetGraphicalItem-g67iWw6S.js";import"./getZIndexFromUnknown-CCgZZRNk.js";import"./useEffectiveDataKey-CM29YBRL.js";import"./useZoomAwareAnimation-KLP_awzS.js";import"./omit-h87nj64V.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
