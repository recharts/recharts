import{r as i,R as e}from"./iframe-DhOEC_qw.js";import{L as m}from"./LineChartArgs-C6kzjQAk.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-Do-dlS5G.js";import{R as C}from"./zIndexSlice-CzLE3Qe9.js";import{L as s}from"./Line-BPdP_dgq.js";import{X as p}from"./XAxis-e45pm8q8.js";import{T as c}from"./Tooltip-BVAVkie2.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-B-GT3Kv8.js";import"./resolveDefaultProps-h0ODYirK.js";import"./get-CjriyByo.js";import"./axisSelectors-qpFC53ZA.js";import"./redux-toolkit.esm-LSuXxbIj.js";import"./index-Cv71of_I.js";import"./index-BCqwfwVx.js";import"./polarAxisSelectors-58FKv77D.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CHenngTY.js";import"./index-COKKf_k6.js";import"./index-CO4jyV9L.js";import"./renderedTicksSlice-CkhHIjKk.js";import"./index-DCT0vr9A.js";import"./fillDefinitions-BHHe33OW.js";import"./CartesianChart-Du4vGCFw.js";import"./chartDataContext-BhOs5_ne.js";import"./CategoricalChart-CWTi5mmU.js";import"./getRadiusAndStrokeWidthFromDot-IYzHeFXX.js";import"./Layer-Djz-EMaP.js";import"./Curve-B4gKL_D4.js";import"./types-C0kFfdZ0.js";import"./step-6-ZrsYxx.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-DIQT1m5g.js";import"./Label-DEWlbn3W.js";import"./Text-Cq1QuCI3.js";import"./ZIndexLayer-DOI9JIsU.js";import"./ActivePoints-DOb95ZiL.js";import"./Dot-Yt0gEtzo.js";import"./activeStyles-Knw5fXj9.js";import"./useAnimationId-By9WiNax.js";import"./Symbols-Bu6LC_GK.js";import"./symbol-CtdI88sD.js";import"./ErrorBarContext-DDsKaIJs.js";import"./SetGraphicalItem-D4wuaFcB.js";import"./ActiveShapeUtils-D0OeAS02.js";import"./useEffectiveDataKey-DK5-xzcN.js";import"./CartesianAxis-CoA1MVqP.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getUniqPayload-JKRcb9rE.js";import"./uniqBy-Ci_Ahz_1.js";import"./iteratee-Bs7Kuy13.js";import"./isArguments-yB-y1yaH.js";import"./Cross-CexCnohK.js";import"./Rectangle-Clo7Fwz_.js";import"./util-Dxo8gN5i.js";import"./Sector-C3Y-Kmgv.js";const we={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Ke=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
