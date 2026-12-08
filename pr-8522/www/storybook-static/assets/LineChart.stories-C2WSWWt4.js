import{r as i,R as e}from"./iframe-DRuz_5S9.js";import{L as m}from"./LineChartArgs-CRL72UCl.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-CkBdxvA9.js";import{R as C}from"./zIndexSlice-dPMxxS1t.js";import{L as s}from"./Line-urH9HDxx.js";import{X as p}from"./XAxis-gFCKt50V.js";import{T as c}from"./Tooltip-BkK1SoI2.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CvGkyvNe.js";import"./resolveDefaultProps-xDAHL3jj.js";import"./get-DleaNqK5.js";import"./axisSelectors-Dt0NtEf0.js";import"./redux-toolkit.esm-BkM-bOb2.js";import"./index-CxPkNwVz.js";import"./index-De1PvpIC.js";import"./polarAxisSelectors-Bw8zJN1K.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BOEHTcbr.js";import"./index-CDtxZTSZ.js";import"./renderedTicksSlice-ChmoNzFm.js";import"./index-ctwz3gwJ.js";import"./fillDefinitions-CnuP0PEQ.js";import"./CartesianChart-D8N7E1XM.js";import"./chartDataContext-GsEvk2HS.js";import"./CategoricalChart-BlJx2F54.js";import"./getRadiusAndStrokeWidthFromDot-DnMJYhoh.js";import"./Layer-CYi9sFM7.js";import"./Curve-BuLzAeYd.js";import"./types-CajgEyaw.js";import"./step-Bo2otsNG.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CWRrR48j.js";import"./useAnimationId-BeMjifZq.js";import"./dataEntryStyles-9h_1dXgi.js";import"./Label-kDaP_Pfl.js";import"./Text-C8yi2szj.js";import"./ZIndexLayer-Dt-YqAKY.js";import"./ActivePoints-C7_LwjGO.js";import"./Dot-D03HGerh.js";import"./activeStyles-H_14sjyL.js";import"./Symbols-TGSzKlhH.js";import"./symbol-CNG2ND4P.js";import"./ErrorBarContext-Br-96Tu7.js";import"./SetGraphicalItem-BRB9m572.js";import"./ActiveShapeUtils-BLcCV2LG.js";import"./useEffectiveDataKey-B7tFCXf_.js";import"./CartesianAxis-CaZTr-Ro.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Dbs1x2F4.js";import"./Rectangle-79MFZIfK.js";import"./util-Dxo8gN5i.js";import"./Sector-CRQUcGaC.js";const Ie={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Se=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
