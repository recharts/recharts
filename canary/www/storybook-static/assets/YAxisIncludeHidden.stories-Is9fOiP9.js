import{r as f,R as e}from"./iframe-CEOcKmGw.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-CKsx6WO7.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CiEef8XQ.js";import{C as k}from"./ComposedChart-J85IyTIf.js";import{X as K}from"./XAxis-B26ovWKq.js";import{L as v}from"./Legend-C_fjZ0mZ.js";import{B as a}from"./Bar-Clul6_h4.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DYr_xqfR.js";import"./get-CjriyByo.js";import"./Label-117eeUsO.js";import"./Text-DjdyS2vT.js";import"./ZIndexLayer-HS0bB4v1.js";import"./index-BhfBOJlX.js";import"./index-B4GxfADJ.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DzXEN5ID.js";import"./redux-toolkit.esm-DC-2ZmEE.js";import"./axisSelectors-CJM_8ex7.js";import"./diverging-C6Ieh2d1.js";import"./CartesianAxis-C2htIN8U.js";import"./Layer-CilNGxkP.js";import"./types-zV1beHdF.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Cm6rCEUi.js";import"./index-hUnwMjRM.js";import"./index-B3ZQyVBm.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-BhJ1CvlL.js";import"./index-BUv9-mmF.js";import"./fillDefinitions-Dv-gC2h3.js";import"./CartesianChart-Cviz3rby.js";import"./chartDataContext-s_ipfXiv.js";import"./CategoricalChart-B3nyurDN.js";import"./Symbols-DY5sZ9R9.js";import"./symbol-DSNnbMmd.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BEwHOinF.js";import"./uniqBy-vBZdTYNH.js";import"./iteratee-CEWZ8Fz3.js";import"./isArguments-yB-y1yaH.js";import"./dataEntryStyles-ByiL-qaM.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-C_WTZRsn.js";import"./useAnimationId-CQ4Nd2U5.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DIYH2Axb.js";import"./tooltipContext-n3fOIfW9.js";import"./ErrorBarContext-B1CZAmJd.js";import"./activeStyles-B6KbGipm.js";import"./SetGraphicalItem-C7zOwGOP.js";import"./getZIndexFromUnknown-BkF7VW23.js";import"./useEffectiveDataKey-C51dosGN.js";import"./omit-DGd57OFl.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
