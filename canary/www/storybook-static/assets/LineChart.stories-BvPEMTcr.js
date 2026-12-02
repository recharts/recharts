import{r as i,R as e}from"./iframe-BaYJx1MN.js";import{L as m}from"./LineChartArgs-_4Tl32i6.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-qQm64qMr.js";import{R as C}from"./zIndexSlice-C_8TXGGF.js";import{L as s}from"./Line-BH35wj7U.js";import{X as p}from"./XAxis-Cc-C8TEq.js";import{T as c}from"./Tooltip-D1t2e3Qz.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CIAYeDMC.js";import"./resolveDefaultProps-4h9DXR8m.js";import"./get-cmkoey9f.js";import"./axisSelectors-DgZOqvvO.js";import"./redux-toolkit.esm-DSG5goBG.js";import"./index-BDXd3Fph.js";import"./index-BP5AlJBz.js";import"./polarAxisSelectors-Bg2SOjeJ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-D3YKohUA.js";import"./index-6NR78tZR.js";import"./index-4nzt0tdo.js";import"./renderedTicksSlice-BYr-OZk1.js";import"./index-P_yhpUNR.js";import"./fillDefinitions-Ahp2Bd22.js";import"./CartesianChart-GMxhAJoC.js";import"./chartDataContext-DTIIYxs6.js";import"./CategoricalChart-DlQd5OFG.js";import"./getRadiusAndStrokeWidthFromDot-DqkvAwbN.js";import"./Layer-_O9Bp6nY.js";import"./Curve-FdqNosqW.js";import"./types-lsSlN2qx.js";import"./step-CvP1niW3.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CqMhKY1Q.js";import"./dataEntryStyles-DetW9Iov.js";import"./Label-iorzfIP_.js";import"./Text-DqWSOCFS.js";import"./ZIndexLayer-B5ECna8q.js";import"./ActivePoints-E-gE5fKD.js";import"./Dot-BLYiP3I1.js";import"./activeStyles-Chc45t2_.js";import"./useAnimationId-CxgSBn0H.js";import"./Symbols-nBWjqsHZ.js";import"./symbol-BCafST5C.js";import"./ErrorBarContext-BoikVv-J.js";import"./SetGraphicalItem-DJvoUFS4.js";import"./ActiveShapeUtils-DhWrFlLr.js";import"./useEffectiveDataKey-cYwL_QdQ.js";import"./CartesianAxis-CpFMre2R.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-D-eW9o-0.js";import"./uniqBy-sKxZ-NeZ.js";import"./iteratee-D4zkJ7ds.js";import"./isArguments-D_mRQkS-.js";import"./Cross-Buzbi_lu.js";import"./Rectangle-BtvqD-nw.js";import"./util-Dxo8gN5i.js";import"./Sector-Cvdo5_yB.js";const Ke={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Oe=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
