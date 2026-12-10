import{r as i,R as e}from"./iframe-CqPV2Tyq.js";import{L as m}from"./LineChartArgs-CRL72UCl.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-BXNtSL9m.js";import{R as C}from"./zIndexSlice-O3QGWWMf.js";import{L as s}from"./Line-BbVv__wh.js";import{X as p}from"./XAxis-B9cMhATV.js";import{T as c}from"./Tooltip-JvVxY8Tn.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CNyzlz3h.js";import"./resolveDefaultProps-gjMdEily.js";import"./get-DkFe6FfX.js";import"./axisSelectors-Jhv_XqmM.js";import"./redux-toolkit.esm-B3z6cWeT.js";import"./index-D_Q2XeCQ.js";import"./index-DE-ZQC7t.js";import"./polarAxisSelectors-DxKhyATF.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-XB-vK-oZ.js";import"./index-CcF9kbm7.js";import"./renderedTicksSlice-ttIgFtmj.js";import"./index-CzyPUHf3.js";import"./fillDefinitions-DFHzZppa.js";import"./CartesianChart-DatPIPDQ.js";import"./chartDataContext-B_9Ff40A.js";import"./CategoricalChart-BJU9YpiL.js";import"./getRadiusAndStrokeWidthFromDot-So0Cn4JI.js";import"./Layer-UDvDtKpB.js";import"./Curve-2UyjlI20.js";import"./types-D8BYeHTA.js";import"./step-DbeOjWgv.js";import"./path-BBMZd4YL.js";import"./useAnimationId-C4slUqJ8.js";import"./dataEntryStyles-CoNjy46n.js";import"./Label-DKrW96wM.js";import"./Text-CCs1SfUo.js";import"./ZIndexLayer-Dmmu16FV.js";import"./ActivePoints-B9FjL39k.js";import"./Dot-DtppiAxU.js";import"./activeStyles-CbvyKV33.js";import"./Symbols-LIK1cFrB.js";import"./symbol-IKFsiG9o.js";import"./ErrorBarContext-DdwFP5Ye.js";import"./SetGraphicalItem-AEzuk5Ff.js";import"./ActiveShapeUtils-BviyHGCr.js";import"./useEffectiveDataKey-D4BpfoUQ.js";import"./CartesianAxis-BDYL--XL.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-B73nuqDR.js";import"./Rectangle-CXa-DRnL.js";import"./util-Dxo8gN5i.js";import"./Sector-DJstgniN.js";const Ie={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Se=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
}`,...(h=(v=n.parameters)==null?void 0:v.docs)==null?void 0:h.source}}};export{r as API,n as SynchronizedTooltip,Se as __namedExportsOrder,Ie as default};
