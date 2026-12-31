import{r as i,R as e}from"./iframe-DVHNH_9t.js";import{L as m}from"./LineChartArgs-BLaR67-W.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-Ci9G5i4_.js";import{R as C}from"./zIndexSlice-DjKaxuLr.js";import{L as s}from"./Line-Bd2AVeqb.js";import{X as p}from"./XAxis-CuKxdN_P.js";import{T as c}from"./Tooltip-Da0JgBKm.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-D5afEVSc.js";import"./resolveDefaultProps-CArz_tjw.js";import"./get-DkFe6FfX.js";import"./axisSelectors-O8bzzVMi.js";import"./redux-toolkit.esm-Dal9RDNK.js";import"./index-DttaZbKy.js";import"./index-ourwjRFB.js";import"./viewport-BUUV-fzw.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CNMSNhvD.js";import"./index-BXYvuTJ-.js";import"./renderedTicksSlice-B75rcGpx.js";import"./index-BwessGsk.js";import"./fillDefinitions-DLjZ4D9_.js";import"./CartesianChart-CxSvN8VV.js";import"./chartDataContext-BkGaf-TV.js";import"./CategoricalChart-CJpY9W2a.js";import"./once-Cymp7K-m.js";import"./Layer-lp1fsi48.js";import"./Curve-CbG53i1p.js";import"./types-BJLW_rzL.js";import"./step-1QL6u4wZ.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-q9ChwoZM.js";import"./useAnimationId-BKXvFxxC.js";import"./dataEntryStyles-BosyEFUi.js";import"./Label-CBF_DNlt.js";import"./Text-57LUGmIy.js";import"./ZIndexLayer-BCa_z_yn.js";import"./ActivePoints-IipZOLwZ.js";import"./Dot-CsopHNvu.js";import"./Symbols-DD-r6ro7.js";import"./symbol-CHbj-WqO.js";import"./activeStyles-B0QJjdw1.js";import"./ErrorBarContext-K_axYbiL.js";import"./SetGraphicalItem-TVWNw0dQ.js";import"./useIsDotOffScreen-D7GSXDb6.js";import"./ActiveShapeUtils-CcPiBZik.js";import"./useEffectiveDataKey-DKysoTwp.js";import"./CartesianAxis-CeQDHZRt.js";import"./tags-1ets24TJ.js";import"./getTicks-CrM5znhP.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BpyKM74w.js";import"./Rectangle-CV6ALixS.js";import"./util-Dxo8gN5i.js";import"./Sector-BMS71qOx.js";const Ke={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Oe=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
