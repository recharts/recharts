import{r as f,R as e}from"./iframe-CYFIe4tD.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-Bm21HY7j.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CG0sX3ml.js";import{C as k}from"./ComposedChart-BKe8Ck3L.js";import{X as K}from"./XAxis-DHg6i2A6.js";import{L as v}from"./Legend-DaZIte9V.js";import{B as a}from"./Bar-B0TLWdya.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bvf6u4iH.js";import"./get-cmkoey9f.js";import"./Label-3IqGK7iD.js";import"./Text-BjgIYOV_.js";import"./ZIndexLayer-B4qIKRtR.js";import"./index-COlaV7qw.js";import"./index-CeI8faIb.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Bj_8FJXQ.js";import"./redux-toolkit.esm-DrW3OAnX.js";import"./axisSelectors-CpdLDc9O.js";import"./diverging-deHUUNdh.js";import"./CartesianAxis-7r4NeN9o.js";import"./Layer-B4y4v-ZT.js";import"./types-h62VxKLy.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-FSWJsOHy.js";import"./index-DSJqWiA3.js";import"./index-C5jcEFJF.js";import"./RechartsWrapper-OqCLKgkx.js";import"./index-DGj9hRG8.js";import"./fillDefinitions-BS2X8NWF.js";import"./CartesianChart-BqWt0n-0.js";import"./chartDataContext-DqyrBkFh.js";import"./CategoricalChart-DdlM8oa0.js";import"./Symbols-DgVjYQY9.js";import"./symbol-DjBchws_.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-CRl8ns2m.js";import"./uniqBy-Ch__f63A.js";import"./iteratee-CnVOQp-0.js";import"./isArguments-27s-kCU1.js";import"./dataEntryStyles-CrwY52iw.js";import"./Rectangle-BD4S1DL_.js";import"./useAnimationId-CpBPCky0.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DctCeBwj.js";import"./tooltipContext-BPAJXYbt.js";import"./ErrorBarContext-BRn8ClLC.js";import"./activeStyles-DHQEIbpQ.js";import"./SetGraphicalItem-IuE7p9i9.js";import"./getZIndexFromUnknown-DQ_E8a3b.js";import"./useEffectiveDataKey-D-Yp8UKF.js";import"./useZoomAwareAnimation-mKMQigYm.js";import"./omit-Cq3G2Hds.js";const be={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ye=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
