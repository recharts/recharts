import{r as i,R as e}from"./iframe-B_NmAODX.js";import{L as m}from"./LineChartArgs-B5EKjR8R.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-YUBNbRnu.js";import{R as C}from"./zIndexSlice-ClRJZ3Mt.js";import{L as s}from"./Line-DD7O_9Bn.js";import{X as p}from"./XAxis-CcXOGxhd.js";import{T as c}from"./Tooltip-DkGcXnvu.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BEpoXhiC.js";import"./resolveDefaultProps-Dk4uZvN4.js";import"./get-cmkoey9f.js";import"./axisSelectors-SV2IKpms.js";import"./redux-toolkit.esm-BBBcIDzG.js";import"./index-B-Gs1CZ-.js";import"./index-CPJTj4mT.js";import"./polarAxisSelectors-ChBMfYOY.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-73QvUf73.js";import"./index-D-3roin6.js";import"./index-DENQp1kg.js";import"./renderedTicksSlice-DNNdiXWj.js";import"./index-yaJk9E-N.js";import"./fillDefinitions-w-Y0wSDQ.js";import"./CartesianChart-BPbP_yBa.js";import"./chartDataContext-D2D7aX4n.js";import"./CategoricalChart-BuV-yIqY.js";import"./getRadiusAndStrokeWidthFromDot-DZQ0qFJq.js";import"./Layer-BEMo-E78.js";import"./Curve-Dpa6MVyB.js";import"./types--ZMhxn0l.js";import"./step-8LPK0Qfu.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CkhF_NyA.js";import"./dataEntryStyles-CiwmXCqG.js";import"./Label-BJsND3OJ.js";import"./Text-1l6lXAfF.js";import"./ZIndexLayer-BQu19ELK.js";import"./ActivePoints-DTsJYmMu.js";import"./Dot-CUiZViY2.js";import"./activeStyles-BWi4cPw7.js";import"./useAnimationId-Dd8zO8vN.js";import"./Symbols-DlHKEV7_.js";import"./symbol-GjD_mDXz.js";import"./ErrorBarContext-BF79HnbU.js";import"./SetGraphicalItem-BIfHOcTv.js";import"./ActiveShapeUtils-B8KYFem6.js";import"./useEffectiveDataKey-CrzFZ-dC.js";import"./CartesianAxis-Bw61PZO-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-DgrJzGjY.js";import"./uniqBy-B8PxYBKO.js";import"./iteratee-zyndTKxM.js";import"./isArguments-D_mRQkS-.js";import"./Cross-CBN2H2e4.js";import"./Rectangle-_Ag5h-uk.js";import"./util-Dxo8gN5i.js";import"./Sector-7B9LtJvk.js";const Ke={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Oe=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
