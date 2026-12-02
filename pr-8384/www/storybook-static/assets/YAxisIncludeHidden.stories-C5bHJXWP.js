import{r as f,R as e}from"./iframe-CaRL06_q.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-B1YRibEO.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-B3-EXDSn.js";import{C as k}from"./ComposedChart-DxHjwnGk.js";import{X as K}from"./XAxis-BZYW8fNw.js";import{L as v}from"./Legend-DSWjdAMA.js";import{B as a}from"./Bar-CQczGdC3.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BUuP1dQg.js";import"./get-cmkoey9f.js";import"./Label-Duy8SWvw.js";import"./Text-nLI6TPLL.js";import"./ZIndexLayer-Bytx5pPT.js";import"./index-CUFtJBvv.js";import"./index-Cc-J8AIn.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Dd4CfOxC.js";import"./redux-toolkit.esm-CZtCFflw.js";import"./axisSelectors-DupxNv6A.js";import"./diverging-Bab0EpP9.js";import"./CartesianAxis-XEI1dtIp.js";import"./Layer-Da0BtykQ.js";import"./types-Bla6_F2g.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-s_xYCdAI.js";import"./index-BKhD2lkw.js";import"./index-C1vFXapm.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-B5H8LQiG.js";import"./index-D7zmHCNL.js";import"./fillDefinitions-Dxrl2rgS.js";import"./CartesianChart-BikTPWpC.js";import"./chartDataContext-C4XNpRE_.js";import"./CategoricalChart-BimSVwvC.js";import"./Symbols-6yz78P14.js";import"./symbol-D_xubDJC.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-DnkjHmrk.js";import"./uniqBy-Dg59ZrgO.js";import"./iteratee-Ddrxc8hJ.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-BgKJkCCn.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-CT1slM5q.js";import"./useAnimationId-vGkXRffO.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CComG5R9.js";import"./tooltipContext-xkq4JkyH.js";import"./ErrorBarContext-DNh9P5yT.js";import"./activeStyles-DPgNHHFj.js";import"./SetGraphicalItem-C1Nsg2Ts.js";import"./getZIndexFromUnknown-BT7hk8jB.js";import"./useEffectiveDataKey-Bzczi6sA.js";import"./useZoomAwareAnimation-CzCBLYqu.js";import"./omit-DC8GqoVe.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
