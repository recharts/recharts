import{r as f,R as e}from"./iframe-D98k6bIm.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-6zxONdhh.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-D88k_rIP.js";import{C as k}from"./ComposedChart-D_RTLChE.js";import{X as K}from"./XAxis-x5KAO-BE.js";import{L as v}from"./Legend-Dty2NiE7.js";import{B as a}from"./Bar-BbZWuHkq.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BeyQWYKg.js";import"./get-cmkoey9f.js";import"./Label-DQD6s4Wq.js";import"./Text-CEVsrOjd.js";import"./ZIndexLayer-DjczkPUs.js";import"./index-BOPKpUzC.js";import"./index-8BCc9mQ3.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DOI2kirs.js";import"./redux-toolkit.esm-ChP1PsUz.js";import"./axisSelectors-CKOg7qfA.js";import"./diverging-C29tJ-kj.js";import"./CartesianAxis-uQ8V_zKT.js";import"./Layer-BU0rLueH.js";import"./types-8IZlIV_1.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BoG3PKas.js";import"./index-BXVkpcXk.js";import"./index-FA5AgYn5.js";import"./RechartsWrapper-CwZ0zXPL.js";import"./index-BH1Uw4M-.js";import"./fillDefinitions-CS90pHRi.js";import"./CartesianChart-CJZcx2DI.js";import"./chartDataContext-1OuFdD5l.js";import"./CategoricalChart-BFExA8dO.js";import"./Symbols-BssnHdJg.js";import"./symbol-Br_G6ht8.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-CozRV0IO.js";import"./uniqBy-88PQsWaO.js";import"./iteratee-DhXawNMf.js";import"./isArguments-CMW_R_kr.js";import"./dataEntryStyles-D8vnsfLQ.js";import"./Rectangle-B-mfe5lh.js";import"./useAnimationId-Byo8-iB0.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BcoiizyT.js";import"./tooltipContext-ne8e0wcD.js";import"./ErrorBarContext-CVuo4TR3.js";import"./activeStyles-Dxhmtmcl.js";import"./SetGraphicalItem-Bac66TNr.js";import"./getZIndexFromUnknown-D01SKiKR.js";import"./useEffectiveDataKey-zHy9MKh0.js";import"./useZoomAwareAnimation-CBHP-rPU.js";import"./omit-BDCaiNr0.js";const be={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ye=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Ye as __namedExportsOrder,be as default};
