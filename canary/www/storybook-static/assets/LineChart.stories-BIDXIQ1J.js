import{r as i,R as e}from"./iframe-DyHKNaMK.js";import{L as m}from"./LineChartArgs-CRL72UCl.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-timLUwT1.js";import{R as C}from"./zIndexSlice-BlcmPhMi.js";import{L as s}from"./Line-Dgfgn_r0.js";import{X as p}from"./XAxis-BNTOptrn.js";import{T as c}from"./Tooltip-C-Qdap86.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Bo5hHSF6.js";import"./resolveDefaultProps-C4DL3ybz.js";import"./get-DleaNqK5.js";import"./axisSelectors-BhaTcKSs.js";import"./redux-toolkit.esm-BZX0tr8e.js";import"./index-1fhb19Rb.js";import"./index-CaLsCO79.js";import"./polarAxisSelectors-CCOI8frb.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BzAB-CPY.js";import"./index-DnYuFd0J.js";import"./renderedTicksSlice-C_JI-UEZ.js";import"./index-20-QTE1-.js";import"./fillDefinitions-CCvaCytZ.js";import"./CartesianChart-DTDcxvoU.js";import"./chartDataContext-CI86d71_.js";import"./CategoricalChart-DEy-o97x.js";import"./getRadiusAndStrokeWidthFromDot-rGJD8Yod.js";import"./Layer-CRSFQson.js";import"./Curve-n9C-wtq4.js";import"./types-Hb2DYnXt.js";import"./step-BiyKUkmx.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CVSp02To.js";import"./dataEntryStyles-CjAPjED6.js";import"./Label-BAqIxeys.js";import"./Text-BEmQTkHG.js";import"./ZIndexLayer-DUlP2W9e.js";import"./ActivePoints-D82duBXn.js";import"./Dot-CgcHvNEp.js";import"./activeStyles-Oy7x7z-o.js";import"./Symbols-UNi2EuAI.js";import"./symbol-DTpHXndG.js";import"./ErrorBarContext-CVYvfAZl.js";import"./SetGraphicalItem-oFD7cs0X.js";import"./ActiveShapeUtils-DSuDYUj9.js";import"./useEffectiveDataKey-KManJDKP.js";import"./CartesianAxis-CrsouhUm.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./tags-DEgQpUev.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CROFWpS3.js";import"./Rectangle-DvdpvoEa.js";import"./util-Dxo8gN5i.js";import"./Sector-DUuhzKxp.js";const Ie={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Se=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
