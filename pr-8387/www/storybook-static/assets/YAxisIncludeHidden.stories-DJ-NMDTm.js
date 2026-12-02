import{r as f,R as e}from"./iframe-DRblg1iq.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-BApvokkp.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-1VNgfiIx.js";import{C as k}from"./ComposedChart-C3PcNlH1.js";import{X as K}from"./XAxis-BrIfy6z3.js";import{L as v}from"./Legend-d3VvsIKV.js";import{B as a}from"./Bar-zqIcoEMd.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DCj3UfV-.js";import"./get-cmkoey9f.js";import"./Label-B-XJfpdf.js";import"./Text-CpYgVWy9.js";import"./ZIndexLayer-BRBKqlBA.js";import"./index-BCWrKW3W.js";import"./index-DOfVaLbQ.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BCH5NvA_.js";import"./redux-toolkit.esm-CRLyhcSY.js";import"./axisSelectors-DgmEbWqt.js";import"./diverging-DFIb94Z1.js";import"./CartesianAxis-DKZ4E9d3.js";import"./Layer-hCAerq6S.js";import"./types-DrJEMYa8.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Ci9Zjg3I.js";import"./index-CJI6eVS0.js";import"./index-BraNXv9q.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-B1ZBzOhL.js";import"./index-Vecg3C_w.js";import"./fillDefinitions-CmmWowCI.js";import"./CartesianChart-D5PuMxIp.js";import"./chartDataContext-Nmc8mrg7.js";import"./CategoricalChart-_beCaU-k.js";import"./Symbols-SLt5SWuZ.js";import"./symbol-DcySZlUF.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-B2LiEMsK.js";import"./uniqBy-CBkLYrGl.js";import"./iteratee-DufYBovA.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-H1WlsWJJ.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle--5G_Tj_x.js";import"./useAnimationId-DEKjjded.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Cysf2j8k.js";import"./tooltipContext-CfmNdl3Q.js";import"./ErrorBarContext-Bt_DPDrz.js";import"./activeStyles-uHrvxsXI.js";import"./SetGraphicalItem-hMzEW3Lo.js";import"./getZIndexFromUnknown-BSEisiDA.js";import"./useEffectiveDataKey-hFafcB5z.js";import"./useZoomAwareAnimation-DhCENCMO.js";import"./omit-BaCi9l76.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
