import{r as f,R as e}from"./iframe-n0R-qo-k.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-SMYAPNBo.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DpQccXB6.js";import{C as k}from"./ComposedChart-C-SHYm07.js";import{X as K}from"./XAxis-Dk9-8pzu.js";import{L as v}from"./Legend-moKOCAAY.js";import{B as a}from"./Bar-CU9k-Nh0.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-bhGDHkDr.js";import"./get-cmkoey9f.js";import"./Label-BEkyf6a2.js";import"./Text-BYUE-jL5.js";import"./ZIndexLayer-B2KKnoXD.js";import"./index-DovuSZad.js";import"./index-DBYOdsOo.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-0QLi92rR.js";import"./redux-toolkit.esm-Cyt0sBUq.js";import"./axisSelectors-Bue7I1_Q.js";import"./diverging-DQYEoo1I.js";import"./CartesianAxis-CCgIoqS3.js";import"./Layer-BVRvFnRe.js";import"./types-C0Qdcf98.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CKYYXoWn.js";import"./index-DSWLQMKT.js";import"./index-nsvysoJC.js";import"./RechartsWrapper-BhpwyTwf.js";import"./index-BMVSfiYa.js";import"./fillDefinitions-BtsnS8ms.js";import"./CartesianChart-BruVIgE7.js";import"./chartDataContext-Br7Eh2Fh.js";import"./CategoricalChart-BqNqwvPR.js";import"./Symbols-ZVrgrskp.js";import"./symbol-fCs5Sno8.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-C4qpFTPH.js";import"./uniqBy-C9hM4Chc.js";import"./iteratee-D13Y98hF.js";import"./isArguments-vyF_Ms_Q.js";import"./dataEntryStyles-B2F577YS.js";import"./Rectangle-0pC1KsTs.js";import"./useAnimationId-B4Tn4_vD.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-EWh2NXLU.js";import"./tooltipContext-B97V-qGA.js";import"./ErrorBarContext-D3nQt_w3.js";import"./activeStyles-DRXeQ7Ns.js";import"./SetGraphicalItem-CcSWAGPM.js";import"./getZIndexFromUnknown-DIIbcTx_.js";import"./useEffectiveDataKey-OLYrfqyN.js";import"./useZoomAwareAnimation-Bgi3VO3M.js";import"./omit-KFgisn08.js";const be={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ye=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
