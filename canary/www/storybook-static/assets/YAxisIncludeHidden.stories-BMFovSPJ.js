import{r as f,R as e}from"./iframe-BBzanN8k.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-BF4rxbeD.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-cFjwfXIR.js";import{C as k}from"./ComposedChart-DzO5ujh0.js";import{X as K}from"./XAxis-BUQpBu7N.js";import{L as v}from"./Legend-CTPIvpWm.js";import{B as a}from"./Bar-CzGVKBd0.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BjTO9z8x.js";import"./get-cmkoey9f.js";import"./Label-CH3_4WLq.js";import"./Text-CbbPb3X-.js";import"./ZIndexLayer-BUkjx6-Q.js";import"./index-D3Y0r9RO.js";import"./index-DFtuFGXl.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CX9QeYXV.js";import"./redux-toolkit.esm-32Oiji43.js";import"./axisSelectors-B_MOE-tS.js";import"./diverging-B6T6vF5m.js";import"./CartesianAxis-B6BN_L1j.js";import"./Layer-B7gO5TWi.js";import"./types-B0qAzGw7.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-dGF6_ia-.js";import"./index-BUuYb-bH.js";import"./index-B2v3fAFL.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-C_udMZoZ.js";import"./index-Dn-6NWpA.js";import"./fillDefinitions-ClhUyiku.js";import"./CartesianChart-nYlki0S5.js";import"./chartDataContext-DjwOGjcx.js";import"./CategoricalChart-D8OmtX5O.js";import"./Symbols-tyS_Dk10.js";import"./symbol-Ht3c4w6y.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-XZ_SnrMA.js";import"./uniqBy-uLjImQA0.js";import"./iteratee-CFuCwZgc.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-BoFniryL.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-B-_PcjlQ.js";import"./useAnimationId-6CLyznB1.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CHUY6bj3.js";import"./tooltipContext-DF4ThUUg.js";import"./ErrorBarContext-CzPaz9KF.js";import"./activeStyles-DaO2yu8P.js";import"./SetGraphicalItem-DQ-mLK82.js";import"./getZIndexFromUnknown-CRJM_Nr5.js";import"./useEffectiveDataKey-CjT_xaN8.js";import"./useZoomAwareAnimation-2xUBhTuH.js";import"./omit-B7_fK25y.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
