import{r as i,R as e}from"./iframe-DzPZ0FfH.js";import{L as m}from"./LineChartArgs-C6kzjQAk.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-DX32LxPb.js";import{R as C}from"./zIndexSlice-y71PyA93.js";import{L as s}from"./Line-DugSrOsV.js";import{X as p}from"./XAxis-Fh76v5Yl.js";import{T as c}from"./Tooltip-BNj8IsFL.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DISlF7Dj.js";import"./resolveDefaultProps-CU-uB7Z5.js";import"./get-CjriyByo.js";import"./axisSelectors-D3Javp5g.js";import"./redux-toolkit.esm-CmHkCNZo.js";import"./index-Zjet9nMv.js";import"./index-ueonxx1w.js";import"./polarAxisSelectors-CAvCzVIi.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-HYiZZqQK.js";import"./index-D_bIRi4V.js";import"./index-Abt5A60S.js";import"./renderedTicksSlice-BochDbwL.js";import"./index-CnYbsF_J.js";import"./fillDefinitions-Dqt-HNW0.js";import"./CartesianChart-B_Oz1HDI.js";import"./chartDataContext-29BjZ4TI.js";import"./CategoricalChart-CZrUa7hv.js";import"./getRadiusAndStrokeWidthFromDot-C55DziiQ.js";import"./Layer-nnrhAlpK.js";import"./Curve-NqaXbIgl.js";import"./types-QTRzJTNY.js";import"./step-DETyHIiQ.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-yMbU47LJ.js";import"./Label-CkxLPWar.js";import"./Text-XHQKe1An.js";import"./ZIndexLayer-ozcjTC9C.js";import"./ActivePoints-Bv_91ktJ.js";import"./Dot-Bfeh412-.js";import"./activeStyles-Bw0H7d_W.js";import"./useAnimationId-xVFql-N1.js";import"./Symbols-BOMUjTy2.js";import"./symbol-UYu1Oa96.js";import"./ErrorBarContext-y78vaZQq.js";import"./SetGraphicalItem-BikAcYk1.js";import"./ActiveShapeUtils-DNspZjle.js";import"./useEffectiveDataKey-1Zq-SoS2.js";import"./CartesianAxis-BeSbWq_G.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getUniqPayload-OphDZX2V.js";import"./uniqBy-Cvzqoh8J.js";import"./iteratee-Da0aATax.js";import"./isArguments-yB-y1yaH.js";import"./Cross-C6qplyw2.js";import"./Rectangle-ByH4jfso.js";import"./util-Dxo8gN5i.js";import"./Sector-B9l3QbR3.js";const we={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Ke=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: 'Simple',
  render: (args: Args) => {
    const [isHovered, setIsHovered] = useState(false);
    const onMouseEnter = useCallback(() => {
      setIsHovered(true);
    }, [setIsHovered]);
    const onMouseLeave = useCallback(() => {
      setIsHovered(false);
    }, [setIsHovered]);
    return <ResponsiveContainer width="100%" height={400}>
        <LineChart {...args}>
          <Line onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave} dataKey="uv" strokeWidth={isHovered ? 8 : 4} animationDuration={5000} />
        </LineChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(LineChartArgs),
    data: pageData
  }
}`,...(u=(l=r.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};var g,v,h;n.parameters={...n.parameters,docs:{...(g=n.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <div>
        <LineChart {...args} id="BookOne" className="BookOne">
          <Line isAnimationActive={false} name="BookOne" type="monotone" dataKey="uv" stroke="#111" />
          <XAxis dataKey="name" />
          <Tooltip active />
        </LineChart>
        <LineChart {...args} id="BookTwo" className="BookTwo">
          <Line isAnimationActive={false} name="BookTwo" type="monotone" dataKey="uv" stroke="#ff7300" />
          <XAxis dataKey="name" />
          <Tooltip />
        </LineChart>
      </div>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(LineChartArgs),
    data: pageData,
    syncId: 'example-syncId',
    width: 400,
    height: 400
  }
}`,...(h=(v=n.parameters)==null?void 0:v.docs)==null?void 0:h.source}}};export{r as API,n as SynchronizedTooltip,Ke as __namedExportsOrder,we as default};
