import{r as f,R as e}from"./iframe-DnN01vHc.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-zYcGWT-X.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-D3gpD6xF.js";import{C as k}from"./ComposedChart-BfQziRmW.js";import{X as K}from"./XAxis-CcvuoObq.js";import{L as v}from"./Legend-UPEVJ6-h.js";import{B as a}from"./Bar-DejjteDi.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-2-1xizbL.js";import"./get-cmkoey9f.js";import"./Label-COanspfY.js";import"./Text-BPiyzv8j.js";import"./ZIndexLayer-Ds3u7zzC.js";import"./index-CRLHPUw_.js";import"./index-WyVMRx0Y.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-zoqiljhg.js";import"./redux-toolkit.esm-CBFVjLl1.js";import"./axisSelectors-DpQnCAUq.js";import"./diverging-ybp5vOgC.js";import"./CartesianAxis-kYj2IwRr.js";import"./Layer-fXjnh_Ub.js";import"./types-Bvjo7pxI.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BvHNMF1d.js";import"./index-Bnm2rnhY.js";import"./index-xOGwNEHP.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-BbuTxQX8.js";import"./index-DLIDaOxd.js";import"./fillDefinitions-C0LRStqN.js";import"./CartesianChart-CHcM0AC2.js";import"./chartDataContext-D4VkcqMK.js";import"./CategoricalChart-CQNXG4-L.js";import"./Symbols-DmX81-Ik.js";import"./symbol-Nws3EsZ-.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-D7E7GSLd.js";import"./uniqBy-sczlkksm.js";import"./iteratee-C-FaSwGt.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-BhtlkZv_.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-DZFKJuZO.js";import"./useAnimationId-C-g0fPcj.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D91j7FjT.js";import"./tooltipContext-qc4TfArn.js";import"./ErrorBarContext-F5L9pXiP.js";import"./activeStyles-BXhwpEv0.js";import"./SetGraphicalItem-CMH2Wye7.js";import"./getZIndexFromUnknown-DMjh8gq5.js";import"./useEffectiveDataKey-CksSMp8A.js";import"./useZoomAwareAnimation-DqDXUaqz.js";import"./omit-Cf5wMpYF.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
