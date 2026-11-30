import{r as i,R as e}from"./iframe-DqraAks0.js";import{L as m}from"./LineChartArgs-C6kzjQAk.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-DfYzHHKp.js";import{R as C}from"./zIndexSlice-Blm_TMyY.js";import{L as s}from"./Line-tS9Ym6mJ.js";import{X as p}from"./XAxis-BaHsHYrq.js";import{T as c}from"./Tooltip-D6OkLVAJ.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-obOlEuH2.js";import"./resolveDefaultProps-BYeVhfqY.js";import"./get-CjriyByo.js";import"./axisSelectors-CCC7Hu4e.js";import"./redux-toolkit.esm-iTSD1S56.js";import"./index-EfD0OZZ3.js";import"./index-lcLgT5Pq.js";import"./polarAxisSelectors-zGlp8wDm.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CDqYoIuw.js";import"./index-CGgMeqnx.js";import"./index-wujzHMhW.js";import"./renderedTicksSlice-T37M37la.js";import"./index-BL5q_wRP.js";import"./fillDefinitions-CcoJm0Cm.js";import"./CartesianChart-CRRmmOyH.js";import"./chartDataContext-BfFCUtRM.js";import"./CategoricalChart-C9Jr0po6.js";import"./getRadiusAndStrokeWidthFromDot-B8st42hi.js";import"./Layer-DYgzFuoi.js";import"./Curve-BF3F2Ocn.js";import"./types-CDRKulwp.js";import"./step-CdB-OfyY.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-Caawyse6.js";import"./Label-E2PT4LoH.js";import"./Text-ClL5fwSz.js";import"./ZIndexLayer-DbjhYGjQ.js";import"./ActivePoints-BioT8tD1.js";import"./Dot-B1niXcDT.js";import"./activeStyles-BnxtKS62.js";import"./useAnimationId-Cqt5VAhB.js";import"./Symbols-CsBfR5ZX.js";import"./symbol-WssPSgRy.js";import"./ErrorBarContext-zYSdp-PI.js";import"./SetGraphicalItem-CbJsD981.js";import"./ActiveShapeUtils-tWE7BpBW.js";import"./useEffectiveDataKey-UGm--J5I.js";import"./CartesianAxis-DT-iLkka.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getUniqPayload-CzkU1kcK.js";import"./uniqBy-BpR5eiuS.js";import"./iteratee-ip89NToz.js";import"./isArguments-yB-y1yaH.js";import"./Cross-iurCX7jy.js";import"./Rectangle-Cy2vL_4l.js";import"./util-Dxo8gN5i.js";import"./Sector-CKn-X8Al.js";const we={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Ke=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
