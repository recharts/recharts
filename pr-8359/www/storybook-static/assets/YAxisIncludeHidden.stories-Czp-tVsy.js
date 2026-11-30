import{r as f,R as e}from"./iframe-BEvvgW77.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-CeTM1DzN.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-C7DadGjn.js";import{C as k}from"./ComposedChart-CuvHFAPN.js";import{X as K}from"./XAxis-HZzVxfoX.js";import{L as v}from"./Legend-DkvMsJQv.js";import{B as a}from"./Bar-DFuT-Fk9.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-GJAS_6lV.js";import"./get-CjriyByo.js";import"./Label-CSayUAcR.js";import"./Text-BD-3gfAx.js";import"./ZIndexLayer-NLzQr2jY.js";import"./index-DO96BVV9.js";import"./index-BJpzC8Ql.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-COoCAs89.js";import"./redux-toolkit.esm-BClGuuwJ.js";import"./axisSelectors-y3MwpLwA.js";import"./diverging-vwmZnifg.js";import"./CartesianAxis-CZ0nu7PW.js";import"./Layer-BMvuTKBf.js";import"./types-BJGsOevm.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-YvEDv1OQ.js";import"./index-CwhWBEZx.js";import"./index-5Yw0zaPq.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-DD1Un3lm.js";import"./index-CIVU0P08.js";import"./fillDefinitions-CUgJClzH.js";import"./CartesianChart-DzTcOtgV.js";import"./chartDataContext-DEyqtYhC.js";import"./CategoricalChart-CPSZi1o4.js";import"./Symbols-0KjMUvbw.js";import"./symbol-Cz9g06jV.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-q3_1OYB5.js";import"./uniqBy-B-pV2tJf.js";import"./iteratee-CQc4Whex.js";import"./isArguments-yB-y1yaH.js";import"./dataEntryStyles-FOLRUB_1.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle--PdzIuyb.js";import"./useAnimationId-qKZc1l-V.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-B7MT0h-b.js";import"./tooltipContext-DIi7gHhb.js";import"./ErrorBarContext-BcWZYT20.js";import"./activeStyles-CmeOjfp6.js";import"./SetGraphicalItem-C-OxU9Zn.js";import"./getZIndexFromUnknown-DxhOnjrk.js";import"./useEffectiveDataKey-C7L66YM4.js";import"./useZoomAwareAnimation-BxOgVJxF.js";import"./omit-CK1i84Iu.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
