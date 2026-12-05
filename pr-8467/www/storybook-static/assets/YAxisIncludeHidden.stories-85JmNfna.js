import{r as f,R as e}from"./iframe-BSTtRxJK.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-CJE9mxMX.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CV15-643.js";import{C as k}from"./ComposedChart-CG4FTi7b.js";import{X as K}from"./XAxis-DhuSp2wQ.js";import{L as v}from"./Legend-AVw0Gq4g.js";import{B as a}from"./Bar-DpHFuGOf.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bsg2pl_i.js";import"./get-cmkoey9f.js";import"./Label-PQu3kGKW.js";import"./Text-CJFKIGoI.js";import"./ZIndexLayer-DhjW89O3.js";import"./index-9y9gPcP9.js";import"./index-C-7w-_xv.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BOQhpO9C.js";import"./redux-toolkit.esm-dzKSh3dW.js";import"./axisSelectors-3Y9VAkH9.js";import"./diverging-Cql3Bal8.js";import"./CartesianAxis-C_HUNIWl.js";import"./Layer-e2Tqphby.js";import"./types-DCKKfpGp.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Bm4h7iVn.js";import"./index-B0mLPMVb.js";import"./index-L1W3Bqd8.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-DfSP7r7W.js";import"./index-CdLu5d9M.js";import"./fillDefinitions-ByXbX5oz.js";import"./CartesianChart-DCNX332J.js";import"./chartDataContext-ClipXWr2.js";import"./CategoricalChart-DFf3XETw.js";import"./Symbols-D47VVVWf.js";import"./symbol-Dxz2XT-Q.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-DfMO1QYw.js";import"./uniqBy-BGBiWBv6.js";import"./iteratee-CZjYdynw.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-D3QP5I66.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-ByRVBuDN.js";import"./useAnimationId-DyDxsaAA.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-B2Wv0zhq.js";import"./tooltipContext-De0icsvE.js";import"./ErrorBarContext-xj57Mlmk.js";import"./activeStyles-CWGQmOoE.js";import"./SetGraphicalItem-CrB0Z35Q.js";import"./getZIndexFromUnknown-nP8lke9L.js";import"./useEffectiveDataKey-DCsLLHan.js";import"./useZoomAwareAnimation-CTVB9evx.js";import"./omit-C4rRUdLm.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
