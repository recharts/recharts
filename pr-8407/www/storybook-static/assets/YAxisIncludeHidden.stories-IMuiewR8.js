import{r as f,R as e}from"./iframe-hdPFbcY-.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-0IIPip05.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-Bh5N__tO.js";import{C as k}from"./ComposedChart-CUkqdBZ1.js";import{X as K}from"./XAxis-CJ-TJ5cy.js";import{L as v}from"./Legend-Dne39BxQ.js";import{B as a}from"./Bar-x0sw9G5d.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C5uyN-bE.js";import"./get-cmkoey9f.js";import"./Label-B-AkeMMZ.js";import"./Text-DHa1uW05.js";import"./ZIndexLayer-BZgEGgcy.js";import"./index-BIaM1cDm.js";import"./index-CZdupm__.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-UCNXAzys.js";import"./redux-toolkit.esm-BDg71OV-.js";import"./axisSelectors-6GK3XYV-.js";import"./diverging-Btz_Hf3i.js";import"./CartesianAxis-BYZmyhE2.js";import"./Layer-tHmLPCnL.js";import"./types-HAyPB9rN.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-H9VnonxZ.js";import"./index-DP7_Q-Pd.js";import"./index-BWiPjUqd.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-BfTNNKhg.js";import"./index-CDpE2rpC.js";import"./fillDefinitions-7JvgxEND.js";import"./CartesianChart-Byy-6dng.js";import"./chartDataContext-BI7yjgN3.js";import"./CategoricalChart-RA_tuGMJ.js";import"./Symbols-C_IETYVz.js";import"./symbol-CYDG1pH8.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-AbyvhC8l.js";import"./uniqBy-XF2TLSxm.js";import"./iteratee-B7o_evH6.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-Dfdo-0Al.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-B8kVDqz8.js";import"./useAnimationId-PRDkV3wl.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CJjqVPJr.js";import"./tooltipContext-CtUKHFZI.js";import"./ErrorBarContext-JPUoc8O8.js";import"./activeStyles-Cugm1cdB.js";import"./SetGraphicalItem-Uj7ML84N.js";import"./getZIndexFromUnknown-QDi8IkCY.js";import"./useEffectiveDataKey-sL1FNxgG.js";import"./useZoomAwareAnimation-AE2F2wja.js";import"./omit-B4Nzfmr-.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
