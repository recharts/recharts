import{r as f,R as e}from"./iframe-CQCHoacD.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-B59wVLux.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-C-r1f8hb.js";import{C as k}from"./ComposedChart-OVQl0xRT.js";import{X as K}from"./XAxis-tZQbYXCz.js";import{L as v}from"./Legend-D2hOeaBl.js";import{B as a}from"./Bar-C6WBmGPj.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DmoRpUpZ.js";import"./get-CjriyByo.js";import"./Label-FdL-laeu.js";import"./Text-CdezWe5P.js";import"./ZIndexLayer-DVFmYNIi.js";import"./index-CW-gH5Wa.js";import"./index-DGDDvMP8.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B0AXIJ6u.js";import"./redux-toolkit.esm-S8AQYZmv.js";import"./axisSelectors-D9k1x4sg.js";import"./diverging-D7Qfm4RK.js";import"./CartesianAxis-DnpZc3fA.js";import"./Layer-BcLgp8Sh.js";import"./types-D4215Agn.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CXuMLIvN.js";import"./index-BUCsJgGW.js";import"./index-CdiV6UXg.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-DElUt5IE.js";import"./index-BeE2t3Yk.js";import"./fillDefinitions-DGdw97In.js";import"./CartesianChart-ZchmToXp.js";import"./chartDataContext-OOpMCpAM.js";import"./CategoricalChart-CvMlSYiB.js";import"./Symbols-Bj1yyiju.js";import"./symbol-G5Jil8xH.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-30e0f8E_.js";import"./uniqBy-BTfEjHQ1.js";import"./iteratee-BXC_CQWT.js";import"./isArguments-yB-y1yaH.js";import"./dataEntryStyles-DSZ9Z7ue.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-nRE1gYNA.js";import"./useAnimationId-DWBksYm2.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CQ-SPu-i.js";import"./tooltipContext-7F79IkDW.js";import"./ErrorBarContext-BAjdtJ9R.js";import"./activeStyles-C_e0Gb3b.js";import"./SetGraphicalItem-CIN6vzMJ.js";import"./getZIndexFromUnknown-CsAYXYCP.js";import"./useEffectiveDataKey-CUeWlh9m.js";import"./useZoomAwareAnimation-LUavkYXb.js";import"./omit-BvqFyirk.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
