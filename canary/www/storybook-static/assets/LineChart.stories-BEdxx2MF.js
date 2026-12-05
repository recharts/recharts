import{r as i,R as e}from"./iframe-BtJt4our.js";import{L as m}from"./LineChartArgs-B5EKjR8R.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-B71ukecS.js";import{R as C}from"./zIndexSlice-CnSe_5jk.js";import{L as s}from"./Line-CedNnGhe.js";import{X as p}from"./XAxis-Cj4flwiW.js";import{T as c}from"./Tooltip-DM8uesZe.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-D-XzwAxn.js";import"./resolveDefaultProps-PyxNW1eH.js";import"./get-cmkoey9f.js";import"./axisSelectors-BYozEhWd.js";import"./redux-toolkit.esm-DEo4jN-X.js";import"./index-DB9ZmJxt.js";import"./index-DMs1urvs.js";import"./polarAxisSelectors-68NMU0e0.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-C52VdYLs.js";import"./index-CwlQ9Gwi.js";import"./index-DwKh4NHq.js";import"./renderedTicksSlice-DqIhkxIT.js";import"./index-BJFLQaGc.js";import"./fillDefinitions-BBoWknUI.js";import"./CartesianChart-BuwSyikS.js";import"./chartDataContext-DK2bnUX_.js";import"./CategoricalChart-CqJYAys7.js";import"./getRadiusAndStrokeWidthFromDot-DvGCe3c-.js";import"./Layer-BMwMRa-6.js";import"./Curve-CAivigMe.js";import"./types-BuUAZwO7.js";import"./step-BLQl1dAk.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-C9GJPFpm.js";import"./dataEntryStyles-DURJlRUN.js";import"./Label-C9sw7ilR.js";import"./Text-gx4ATcmq.js";import"./ZIndexLayer-DO17hReO.js";import"./ActivePoints-DiGapYhu.js";import"./Dot-9063gEvp.js";import"./activeStyles-ZcCoRK7M.js";import"./useAnimationId-CbsIDU41.js";import"./Symbols-ksIsBYuj.js";import"./symbol-Dd-rEJuO.js";import"./ErrorBarContext-VvqjBw1u.js";import"./SetGraphicalItem-DVtO0v3B.js";import"./ActiveShapeUtils-BDgL5gJi.js";import"./useEffectiveDataKey-B_tV3pjU.js";import"./CartesianAxis-WDBMpXkL.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-znYUHvWi.js";import"./uniqBy-B96A2VjN.js";import"./iteratee-DEHOkfV2.js";import"./isArguments-D_mRQkS-.js";import"./Cross-BTDyej6l.js";import"./Rectangle-QmWPneC_.js";import"./util-Dxo8gN5i.js";import"./Sector-w8Pn2KU-.js";const Ke={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Oe=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
