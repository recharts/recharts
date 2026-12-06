import{r as f,R as e}from"./iframe-BAFUS_wY.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-VsVHOzgl.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-QND-G94E.js";import{C as k}from"./ComposedChart-yhAA7p_y.js";import{X as K}from"./XAxis-DjSAi5Zm.js";import{L as v}from"./Legend-D5vmJo_r.js";import{B as a}from"./Bar-B3Y28ycJ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C2-8ZxPn.js";import"./get-cmkoey9f.js";import"./Label-mgzxH2ee.js";import"./Text-CGQ7RtGW.js";import"./ZIndexLayer-DL8i5Z4S.js";import"./index-BkgM7F0J.js";import"./index-BeynaIMj.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DBD__i7_.js";import"./redux-toolkit.esm-DLOG9G-B.js";import"./axisSelectors-C4qKTFyt.js";import"./diverging-B0xn4Vh7.js";import"./CartesianAxis-DZItNzMD.js";import"./Layer-B7K3XGPN.js";import"./types-CjnTzCkV.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Cf_ikFDr.js";import"./index-B0p6ovJJ.js";import"./index-DrpEaFPc.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-BndIalUN.js";import"./index-BPLyBFsH.js";import"./fillDefinitions-D_g28KAH.js";import"./CartesianChart-BnIlSx62.js";import"./chartDataContext-rPbmsiMB.js";import"./CategoricalChart-BJZzE8UQ.js";import"./Symbols-CNhBdW7-.js";import"./symbol-DJWyrykc.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-DbJOODdT.js";import"./uniqBy-sLM6ejkz.js";import"./iteratee-D_UhJ8ST.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-6Hj-cOnp.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-6OgNeWw3.js";import"./useAnimationId-BPrpuoVM.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-B6G3x3nE.js";import"./tooltipContext-ObZWaZW5.js";import"./ErrorBarContext-BtQiw6D0.js";import"./activeStyles-BsQLe82X.js";import"./SetGraphicalItem-DSTcatri.js";import"./getZIndexFromUnknown-kr3PlyX-.js";import"./useEffectiveDataKey-Dr1hm28L.js";import"./useZoomAwareAnimation-DCmaTrGd.js";import"./omit-B9Fu1Zka.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
