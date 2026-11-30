import{r as i,R as e}from"./iframe-DPZ7261C.js";import{L as m}from"./LineChartArgs-C6kzjQAk.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-DFHubZBK.js";import{R as C}from"./zIndexSlice-ClFFxSep.js";import{L as s}from"./Line-CimQw_Oe.js";import{X as p}from"./XAxis-5hOOxY2A.js";import{T as c}from"./Tooltip-Co7oQCvT.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-IMUyoUwK.js";import"./resolveDefaultProps-BOEiL9p7.js";import"./get-CjriyByo.js";import"./axisSelectors-BQFU3JT-.js";import"./redux-toolkit.esm--FsaCbQU.js";import"./index-CT0T4gGu.js";import"./index-BCqedBB7.js";import"./polarAxisSelectors-Cqh-s8Iu.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-WUUfLezB.js";import"./index-GE5QqDRN.js";import"./index-BisMcsd8.js";import"./renderedTicksSlice-D5JQ6VCZ.js";import"./index-CmBUTU9N.js";import"./fillDefinitions-Dd2L0aeX.js";import"./CartesianChart-Bi0rwh2F.js";import"./chartDataContext-DDwGmNwY.js";import"./CategoricalChart-B9BbZpj4.js";import"./getRadiusAndStrokeWidthFromDot-w9Tv3oRj.js";import"./Layer-CXWtDzVy.js";import"./Curve-B1-h177o.js";import"./types-D3v6C0vl.js";import"./step-jECMUAh0.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-Cgw3cHkN.js";import"./Label-BatKWQrk.js";import"./Text-Btx8V-bM.js";import"./ZIndexLayer-zor8vGua.js";import"./ActivePoints-COg1rymg.js";import"./Dot-DrclzESb.js";import"./activeStyles-Cn-22yhV.js";import"./useAnimationId-CQOQthIh.js";import"./Symbols-MDDijgHC.js";import"./symbol-D2mk9cTO.js";import"./ErrorBarContext-BtmpYc33.js";import"./SetGraphicalItem-DQWw8R5Y.js";import"./ActiveShapeUtils-BfwQrST3.js";import"./useEffectiveDataKey-BDd8J9w0.js";import"./CartesianAxis-r5rq4IJl.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getUniqPayload-m4tQddR4.js";import"./uniqBy-CcTGGd3v.js";import"./iteratee-BVkydvKX.js";import"./isArguments-yB-y1yaH.js";import"./Cross-BF_sQOME.js";import"./Rectangle-DEOOroUZ.js";import"./util-Dxo8gN5i.js";import"./Sector-B6rSQp6w.js";const we={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Ke=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
