import{r as f,R as e}from"./iframe-DzPZ0FfH.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-D2fvh741.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-y71PyA93.js";import{C as k}from"./ComposedChart-CZrbxrhW.js";import{X as K}from"./XAxis-Fh76v5Yl.js";import{L as v}from"./Legend-BCUT16sk.js";import{B as a}from"./Bar-BPmpE_WR.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CU-uB7Z5.js";import"./get-CjriyByo.js";import"./Label-CkxLPWar.js";import"./Text-XHQKe1An.js";import"./ZIndexLayer-ozcjTC9C.js";import"./index-Zjet9nMv.js";import"./index-ueonxx1w.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CAvCzVIi.js";import"./redux-toolkit.esm-CmHkCNZo.js";import"./axisSelectors-D3Javp5g.js";import"./diverging-HYiZZqQK.js";import"./CartesianAxis-BeSbWq_G.js";import"./Layer-nnrhAlpK.js";import"./types-QTRzJTNY.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BochDbwL.js";import"./index-D_bIRi4V.js";import"./index-Abt5A60S.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-DISlF7Dj.js";import"./index-CnYbsF_J.js";import"./fillDefinitions-Dqt-HNW0.js";import"./CartesianChart-B_Oz1HDI.js";import"./chartDataContext-29BjZ4TI.js";import"./CategoricalChart-CZrUa7hv.js";import"./Symbols-BOMUjTy2.js";import"./symbol-UYu1Oa96.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-OphDZX2V.js";import"./uniqBy-Cvzqoh8J.js";import"./iteratee-Da0aATax.js";import"./isArguments-yB-y1yaH.js";import"./dataEntryStyles-yMbU47LJ.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-ByH4jfso.js";import"./useAnimationId-xVFql-N1.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DNspZjle.js";import"./tooltipContext-BtUn0O_c.js";import"./ErrorBarContext-y78vaZQq.js";import"./activeStyles-Bw0H7d_W.js";import"./SetGraphicalItem-BikAcYk1.js";import"./getZIndexFromUnknown-C0RYiqHi.js";import"./useEffectiveDataKey-1Zq-SoS2.js";import"./omit-BfMVYaB9.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
