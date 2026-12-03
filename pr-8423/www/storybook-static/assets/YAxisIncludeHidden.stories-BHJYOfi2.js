import{r as f,R as e}from"./iframe-DOiK2aPI.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-BWHAxRmf.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-By14QTQN.js";import{C as k}from"./ComposedChart-FE1pEU3E.js";import{X as K}from"./XAxis-__zCfcwC.js";import{L as v}from"./Legend-BgMRC5F0.js";import{B as a}from"./Bar-BHtT6Yak.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-puZZcn8z.js";import"./get-cmkoey9f.js";import"./Label-BkSLrTd_.js";import"./Text-DHER5hyi.js";import"./ZIndexLayer-DGfPxYSf.js";import"./index-a6zC5OwM.js";import"./index-VwKEcnBk.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BWCQx1Pb.js";import"./redux-toolkit.esm-BkNLaEqt.js";import"./axisSelectors-VDqjMCQk.js";import"./diverging-NPX7j2Zh.js";import"./CartesianAxis-CPqN59iq.js";import"./Layer-D3q8lgri.js";import"./types-DOOZrly5.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Cy7BrhpN.js";import"./index-qnKRFQGB.js";import"./index-CDBP0q5u.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-CXmxJ01Y.js";import"./index-BkEDgzZL.js";import"./fillDefinitions-NOYTCYdM.js";import"./CartesianChart-CDA2w9kd.js";import"./chartDataContext-PiLdeGcB.js";import"./CategoricalChart-DV2liegb.js";import"./Symbols-B4W48Arf.js";import"./symbol-CWfKnGqX.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BCX9Id8X.js";import"./uniqBy-BPTspjdx.js";import"./iteratee-BH4SDbTT.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-VMmwkDtE.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-BAOgLDK1.js";import"./useAnimationId-CIshetnU.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DXoSsRld.js";import"./tooltipContext-y6H__R77.js";import"./ErrorBarContext-C4KTs_yR.js";import"./activeStyles-DC46qW-Y.js";import"./SetGraphicalItem-CCm3jmNd.js";import"./getZIndexFromUnknown-jPjrsgUk.js";import"./useEffectiveDataKey-CTi6BF4v.js";import"./useZoomAwareAnimation-D6Z0PDVN.js";import"./omit-0-0kCiaf.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
