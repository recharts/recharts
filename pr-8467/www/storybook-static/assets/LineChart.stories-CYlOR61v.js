import{r as i,R as e}from"./iframe-BSTtRxJK.js";import{L as m}from"./LineChartArgs-B5EKjR8R.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-Di2pgwH5.js";import{R as C}from"./zIndexSlice-CV15-643.js";import{L as s}from"./Line-C_hGo77f.js";import{X as p}from"./XAxis-DhuSp2wQ.js";import{T as c}from"./Tooltip-BLGYqYrt.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DfSP7r7W.js";import"./resolveDefaultProps-Bsg2pl_i.js";import"./get-cmkoey9f.js";import"./axisSelectors-3Y9VAkH9.js";import"./redux-toolkit.esm-dzKSh3dW.js";import"./index-9y9gPcP9.js";import"./index-C-7w-_xv.js";import"./polarAxisSelectors-BOQhpO9C.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Cql3Bal8.js";import"./index-B0mLPMVb.js";import"./index-L1W3Bqd8.js";import"./renderedTicksSlice-Bm4h7iVn.js";import"./index-CdLu5d9M.js";import"./fillDefinitions-ByXbX5oz.js";import"./CartesianChart-DCNX332J.js";import"./chartDataContext-ClipXWr2.js";import"./CategoricalChart-DFf3XETw.js";import"./getRadiusAndStrokeWidthFromDot-DjnlMfqc.js";import"./Layer-e2Tqphby.js";import"./Curve-ac8Ef68o.js";import"./types-DCKKfpGp.js";import"./step-BiKxeMql.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CTVB9evx.js";import"./dataEntryStyles-D3QP5I66.js";import"./Label-PQu3kGKW.js";import"./Text-CJFKIGoI.js";import"./ZIndexLayer-DhjW89O3.js";import"./ActivePoints-BZylIgzc.js";import"./Dot-Ci0Wr1QO.js";import"./activeStyles-CWGQmOoE.js";import"./useAnimationId-DyDxsaAA.js";import"./Symbols-D47VVVWf.js";import"./symbol-Dxz2XT-Q.js";import"./ErrorBarContext-xj57Mlmk.js";import"./SetGraphicalItem-CrB0Z35Q.js";import"./ActiveShapeUtils-B2Wv0zhq.js";import"./useEffectiveDataKey-DCsLLHan.js";import"./CartesianAxis-C_HUNIWl.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-DfMO1QYw.js";import"./uniqBy-BGBiWBv6.js";import"./iteratee-CZjYdynw.js";import"./isArguments-D_mRQkS-.js";import"./Cross-BL-IYJV3.js";import"./Rectangle-ByRVBuDN.js";import"./util-Dxo8gN5i.js";import"./Sector-B7l9Ukuo.js";const Ke={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Oe=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
}`,...(h=(v=n.parameters)==null?void 0:v.docs)==null?void 0:h.source}}};export{r as API,n as SynchronizedTooltip,Oe as __namedExportsOrder,Ke as default};
