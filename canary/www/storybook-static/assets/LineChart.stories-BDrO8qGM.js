import{r as i,R as e}from"./iframe-cfXf34DH.js";import{L as m}from"./LineChartArgs-_4Tl32i6.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-DSCYGFfN.js";import{R as C}from"./zIndexSlice-B2K6Az4H.js";import{L as s}from"./Line-z_ioQVXr.js";import{X as p}from"./XAxis-yQNuzLC_.js";import{T as c}from"./Tooltip-BYiCTjoa.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CgsKdOqN.js";import"./resolveDefaultProps-CmNN-JDB.js";import"./get-cmkoey9f.js";import"./axisSelectors-DwTGNerh.js";import"./redux-toolkit.esm-B5MMgn46.js";import"./index-Cet5XJi0.js";import"./index-DJWpyWfD.js";import"./polarAxisSelectors-Ij2nHsLp.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-4eRiPiZm.js";import"./index-CnUGVncs.js";import"./index-BtdtwX8E.js";import"./renderedTicksSlice-xLWAMBBT.js";import"./index-cHOTRa71.js";import"./fillDefinitions-CzSjeYJU.js";import"./CartesianChart-CoPowIr0.js";import"./chartDataContext-CRhsaI1Q.js";import"./CategoricalChart-B7JtOdWb.js";import"./getRadiusAndStrokeWidthFromDot-n_Vd0pWb.js";import"./Layer-W8iqyjF8.js";import"./Curve-DsVP91V9.js";import"./types-BevJxTxm.js";import"./step-DR8npLlW.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-c4lzS-p7.js";import"./dataEntryStyles-B0XxBCef.js";import"./Label-D3XCo9Qu.js";import"./Text-C-r00mcG.js";import"./ZIndexLayer-D6DtRyp7.js";import"./ActivePoints-BoeZlKYu.js";import"./Dot-By_heylg.js";import"./activeStyles-79tXKRH6.js";import"./useAnimationId-CX5rWjHS.js";import"./Symbols-89AZcgqL.js";import"./symbol-BhTYskvZ.js";import"./ErrorBarContext-C7Fny18E.js";import"./SetGraphicalItem-Dv8AzFS7.js";import"./ActiveShapeUtils-xzQkNYpt.js";import"./useEffectiveDataKey-BOH1ZbzN.js";import"./CartesianAxis-BPjNG-PL.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-jlB6OyfI.js";import"./uniqBy-DDcNupk3.js";import"./iteratee-Bk8kqBBy.js";import"./isArguments-D_mRQkS-.js";import"./Cross-CBZIPI-A.js";import"./Rectangle-PqjcKZxR.js";import"./util-Dxo8gN5i.js";import"./Sector-CdjTvvDn.js";const Ke={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Oe=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
