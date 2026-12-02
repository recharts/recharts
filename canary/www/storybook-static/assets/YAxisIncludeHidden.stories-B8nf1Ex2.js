import{r as f,R as e}from"./iframe-CF5XyI75.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-DMkJDIGQ.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CfrmGIeL.js";import{C as k}from"./ComposedChart-BMI9ZzT8.js";import{X as K}from"./XAxis-Djp9JdQn.js";import{L as v}from"./Legend-Cwb02spn.js";import{B as a}from"./Bar-BSLo0kNI.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BMsIP2S6.js";import"./get-cmkoey9f.js";import"./Label-CBzxLBfr.js";import"./Text-D55MujJ5.js";import"./ZIndexLayer-Bqnx97DK.js";import"./index-NFvLwr7T.js";import"./index-BLYVAxgf.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DaPeXlce.js";import"./redux-toolkit.esm-ESRbyCM1.js";import"./axisSelectors-DOx5VTS_.js";import"./diverging-CWBo5wWc.js";import"./CartesianAxis-DA0p1iMB.js";import"./Layer-hnVGZR9e.js";import"./types-V6DEH4uW.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CYd15fzz.js";import"./index-BbzB167O.js";import"./index-DcMF2teG.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-C0TwWZGX.js";import"./index-Drn2wu1D.js";import"./fillDefinitions-kwwI7QDD.js";import"./CartesianChart-TKw9U7KK.js";import"./chartDataContext-Obn8tbtj.js";import"./CategoricalChart-U2CAnpjK.js";import"./Symbols-ChKPAoQT.js";import"./symbol-Du9i6XtK.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BZf4-rEy.js";import"./uniqBy-eJ7v-S1q.js";import"./iteratee-CN3kJSjZ.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-C0Sjrwtk.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-Cw7mds1g.js";import"./useAnimationId-CLkGj-D_.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CivWTDfY.js";import"./tooltipContext-BmsT2u9I.js";import"./ErrorBarContext-GcG1XJAv.js";import"./activeStyles-BfQERbuF.js";import"./SetGraphicalItem-UwIJEjn1.js";import"./getZIndexFromUnknown-CwARKzMT.js";import"./useEffectiveDataKey-BVjkEsr5.js";import"./useZoomAwareAnimation-Bad01wV9.js";import"./omit-DCHmZmAG.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
