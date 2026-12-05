import{r as f,R as e}from"./iframe-f0HxxrqW.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-Ce5ytj1W.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BTVUmKeU.js";import{C as k}from"./ComposedChart-CnqasBxY.js";import{X as K}from"./XAxis-Dq8TLvDM.js";import{L as v}from"./Legend-Z0g3YjGS.js";import{B as a}from"./Bar-DLI7gljy.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BRr6-teP.js";import"./get-cmkoey9f.js";import"./Label-pbaHi5f-.js";import"./Text-xeMH39xZ.js";import"./ZIndexLayer-BXLg0_J2.js";import"./index-DrNcpe6Q.js";import"./index-B8Lg6NNm.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BKJl6NwQ.js";import"./redux-toolkit.esm-D2Xbvp-V.js";import"./axisSelectors-BUtUTV9K.js";import"./diverging-BNyhd-wt.js";import"./CartesianAxis-Dkr9O1Oy.js";import"./Layer-CwPlipjg.js";import"./types-BKUbPqL9.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CEljSRD4.js";import"./index-CWyAWiiY.js";import"./index-BP74Nn7S.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-5XSQkfl4.js";import"./index-BwChqF0G.js";import"./fillDefinitions-BAy4h8v8.js";import"./CartesianChart-DxWP8pZj.js";import"./chartDataContext-DRjEOACc.js";import"./CategoricalChart-6BHWZPJt.js";import"./Symbols-DzPG1Cv4.js";import"./symbol-DXkpMofQ.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BMDLj-mk.js";import"./uniqBy-gVHuo93y.js";import"./iteratee-BDNX3sSD.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-CoU7Z17r.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-CIopvz9H.js";import"./useAnimationId-DQWnEbjO.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DXrAzLGt.js";import"./tooltipContext-BUCnlSCv.js";import"./ErrorBarContext-ZdEeHHEf.js";import"./activeStyles-grvlLVUo.js";import"./SetGraphicalItem-DYYQKq1K.js";import"./getZIndexFromUnknown-CbAb2mux.js";import"./useEffectiveDataKey-BfQ57glJ.js";import"./useZoomAwareAnimation-Bu6H6zhx.js";import"./omit-DISrnaNM.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
