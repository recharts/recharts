import{r as f,R as e}from"./iframe-fUPHPeot.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-BdeXQybb.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-Bi1HWF2m.js";import{C as k}from"./ComposedChart-CA6tW70h.js";import{X as K}from"./XAxis-CgCwmujR.js";import{L as v}from"./Legend-CZUza0xK.js";import{B as a}from"./Bar-CL8UAIL0.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-sPBhyWt9.js";import"./get-CjriyByo.js";import"./Label-Z99l7L3p.js";import"./Text-k2K_vs-Y.js";import"./ZIndexLayer-CYHksv_a.js";import"./index-DRitE_qt.js";import"./index-Bd9nS5bv.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-pEEiDLVH.js";import"./redux-toolkit.esm-DO9tceGH.js";import"./axisSelectors-DbPpkJr0.js";import"./diverging-Co9qAk6R.js";import"./CartesianAxis-rA4WEJyA.js";import"./Layer-Beynr2jS.js";import"./types-D3e4qLVX.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-oBBOTOqu.js";import"./index-CL5v_iE4.js";import"./index-DDBKdoaN.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-BUHp55FP.js";import"./index-BjlkrRZL.js";import"./fillDefinitions-BsA1pEt5.js";import"./CartesianChart-BMowLeJM.js";import"./chartDataContext-CPYW2B-s.js";import"./CategoricalChart-DogSfifR.js";import"./Symbols-DraJyb6l.js";import"./symbol-DORWFYgD.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BoROPyqY.js";import"./uniqBy-BJr0CR7Q.js";import"./iteratee-CwULUXbM.js";import"./isArguments-yB-y1yaH.js";import"./dataEntryStyles-Borw-gth.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-Bx6P20ED.js";import"./useAnimationId-DM0bX0eL.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CmmNMDeA.js";import"./tooltipContext-DENLEEBY.js";import"./ErrorBarContext-D3fR4ZFu.js";import"./activeStyles-C9ZDH7nt.js";import"./SetGraphicalItem-0nCAtPoo.js";import"./getZIndexFromUnknown-CUkMsT2k.js";import"./useEffectiveDataKey-ir7EVmEx.js";import"./useZoomAwareAnimation-sAqCjt1x.js";import"./omit-CeTrQTBW.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
