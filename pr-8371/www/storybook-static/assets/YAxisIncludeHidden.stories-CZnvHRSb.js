import{r as f,R as e}from"./iframe-Up88LqYZ.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-hiVOYM70.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-Bqzv1Vrs.js";import{C as k}from"./ComposedChart-BRIIlsgF.js";import{X as K}from"./XAxis-v0ZrILeK.js";import{L as v}from"./Legend-P9cM5mbv.js";import{B as a}from"./Bar-CqGrQonU.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-4Yil-QUk.js";import"./get-cmkoey9f.js";import"./Label-DXSXJGA_.js";import"./Text-DvWsY1wO.js";import"./ZIndexLayer-BAhFtwe0.js";import"./index-BGe_RtLx.js";import"./index-DjfPzfVK.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DrqEztzP.js";import"./redux-toolkit.esm-DEhFLHS4.js";import"./axisSelectors-CZobvgA8.js";import"./diverging-Cq1Dx5il.js";import"./CartesianAxis-C7RKxyTT.js";import"./Layer-BM2PQyEP.js";import"./types-DmRbSPeI.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DFC_ZSD_.js";import"./index-BxPzB5G4.js";import"./index-Dx-DA6zb.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-YZWAHoL3.js";import"./index-BPFhjkAq.js";import"./fillDefinitions-8TQ_7ohY.js";import"./CartesianChart-DeouivKB.js";import"./chartDataContext-0Fyhbx96.js";import"./CategoricalChart-BWtUqWMw.js";import"./Symbols-tGXfs6Y4.js";import"./symbol-WWZTB1LB.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-C8kMVV9U.js";import"./uniqBy-ClVJHctL.js";import"./iteratee-BpSnbZuL.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-BJbRcmSj.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-D3sBIvEc.js";import"./useAnimationId-CfdE7oEX.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CCxWQbVQ.js";import"./tooltipContext-CiUFe-V9.js";import"./ErrorBarContext-B6QbeAXx.js";import"./activeStyles-BELCiaeB.js";import"./SetGraphicalItem-BpjMToiT.js";import"./getZIndexFromUnknown-pXDXjuNd.js";import"./useEffectiveDataKey-ffA8vEmV.js";import"./useZoomAwareAnimation-BmUh89J2.js";import"./omit-B4v8B-IB.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
