import{r as i,R as e}from"./iframe-CKzpIcaA.js";import{L as m}from"./LineChartArgs-B5EKjR8R.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-BDCfSwUy.js";import{R as C}from"./zIndexSlice-BFFvrBEM.js";import{L as s}from"./Line-C1puzY8A.js";import{X as p}from"./XAxis-CM15sz2l.js";import{T as c}from"./Tooltip-Cm2qYTwc.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Bta207QB.js";import"./resolveDefaultProps-C80Vs8Qx.js";import"./get-cmkoey9f.js";import"./axisSelectors-4uuCgAHd.js";import"./redux-toolkit.esm-BteBST18.js";import"./index-BZHCDgPF.js";import"./index-C6IfummJ.js";import"./polarAxisSelectors-D2dMCdvi.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B9zk4HP5.js";import"./index-c2HGr-uU.js";import"./index-DSrXLYXD.js";import"./renderedTicksSlice-C4Kq3qDt.js";import"./index-SnkriB8B.js";import"./fillDefinitions-DfGtLTtT.js";import"./CartesianChart-CVyQCBLw.js";import"./chartDataContext-B6E4yQd8.js";import"./CategoricalChart-Ccv8h0HF.js";import"./getRadiusAndStrokeWidthFromDot-DtvhZ3gq.js";import"./Layer-BrjAzaMC.js";import"./Curve-BXsRFBMP.js";import"./types-Du8LyIVi.js";import"./step-AkxXsWGC.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DnGGN54g.js";import"./dataEntryStyles-CnrOLu9_.js";import"./Label-jDe5xnIx.js";import"./Text-FNxvR9n-.js";import"./ZIndexLayer-xJ_rTZjk.js";import"./ActivePoints-Cu7yE7ke.js";import"./Dot-8YBRLO2M.js";import"./activeStyles-Dd1FTbNU.js";import"./useAnimationId-CSsyanRF.js";import"./Symbols-urKgSk_C.js";import"./symbol-B1_mjVY4.js";import"./ErrorBarContext-DTPM2tkl.js";import"./SetGraphicalItem-CxHAAqFH.js";import"./ActiveShapeUtils-CzjgSYrX.js";import"./useEffectiveDataKey-opxeNu_m.js";import"./CartesianAxis-2qrL6_3C.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-CWleXd-1.js";import"./uniqBy-Djmc-4Kz.js";import"./iteratee-BZtvES_T.js";import"./isArguments-D_mRQkS-.js";import"./Cross-CEPkBPq_.js";import"./Rectangle-C-HNPEyi.js";import"./util-Dxo8gN5i.js";import"./Sector-QXP-Y03A.js";const Ke={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Oe=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
