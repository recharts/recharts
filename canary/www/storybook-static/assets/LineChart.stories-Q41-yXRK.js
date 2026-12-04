import{r as i,R as e}from"./iframe-CkghGc69.js";import{L as m}from"./LineChartArgs-B5EKjR8R.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-DCd1VUGi.js";import{R as C}from"./zIndexSlice-CbuU-qtN.js";import{L as s}from"./Line-DAxTtn7B.js";import{X as p}from"./XAxis-DVA0XqZA.js";import{T as c}from"./Tooltip-CcTGf75p.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-B9meaEX6.js";import"./resolveDefaultProps-B9r4YQbX.js";import"./get-cmkoey9f.js";import"./axisSelectors-DWeWAfIG.js";import"./redux-toolkit.esm-C2TX7JrN.js";import"./index-BS5Xodv3.js";import"./index-chSOPKdE.js";import"./polarAxisSelectors-HJwF7b7F.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-xkk5Lrdr.js";import"./index-D4e2OEcr.js";import"./index-BrFZa8Gt.js";import"./renderedTicksSlice-BbCnJOAS.js";import"./index-C35dWWnb.js";import"./fillDefinitions-By2o57H2.js";import"./CartesianChart-D3RMcRfW.js";import"./chartDataContext-BmVWOha9.js";import"./CategoricalChart-CceF3EL8.js";import"./getRadiusAndStrokeWidthFromDot-yuAz7sfe.js";import"./Layer-DMCYltUk.js";import"./Curve-BZKHeqyZ.js";import"./types-xBZN9QZD.js";import"./step-CSly14CZ.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DhioDyT1.js";import"./dataEntryStyles-BLluqAzB.js";import"./Label-o4i-pj7T.js";import"./Text-lNoWGpxU.js";import"./ZIndexLayer-BpVl2K-N.js";import"./ActivePoints-BbNeVTrq.js";import"./Dot-CRgOP1As.js";import"./activeStyles-HdsBGSDH.js";import"./useAnimationId-Bt908mbB.js";import"./Symbols-CcQd6Cs7.js";import"./symbol-DshqbUzo.js";import"./ErrorBarContext-DIKRDG8X.js";import"./SetGraphicalItem-BJoVdSIx.js";import"./ActiveShapeUtils-DPeph3oA.js";import"./useEffectiveDataKey-D-5e-IPA.js";import"./CartesianAxis-DByG4XpA.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-DBbDQq5n.js";import"./uniqBy-C-7OTFZw.js";import"./iteratee-BsVDQrDs.js";import"./isArguments-D_mRQkS-.js";import"./Cross-BsH_gsaN.js";import"./Rectangle-Ppl-hx6K.js";import"./util-Dxo8gN5i.js";import"./Sector-BXLVORfc.js";const Ke={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Oe=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
