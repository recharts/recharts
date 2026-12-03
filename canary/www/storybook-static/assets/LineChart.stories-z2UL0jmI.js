import{r as i,R as e}from"./iframe-BUCaaPwV.js";import{L as m}from"./LineChartArgs-B5EKjR8R.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-Br-6VWCt.js";import{R as C}from"./zIndexSlice-DhTIWN_q.js";import{L as s}from"./Line-y5Nu9nNB.js";import{X as p}from"./XAxis-dm4lZsU9.js";import{T as c}from"./Tooltip-DNTfHIiS.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CGEVyI3L.js";import"./resolveDefaultProps-D-IX_e05.js";import"./get-cmkoey9f.js";import"./axisSelectors-DLpUDzzi.js";import"./redux-toolkit.esm-PMI8xjNM.js";import"./index-BaxmhJKU.js";import"./index-C7dgTIL3.js";import"./polarAxisSelectors-BY038PlH.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CjJv0Pvn.js";import"./index-Cr3Wxoqe.js";import"./index-C9AsCQ_G.js";import"./renderedTicksSlice-DldHbocl.js";import"./index-B59ujjCG.js";import"./fillDefinitions-DvPuhSGg.js";import"./CartesianChart-qPCjrcs_.js";import"./chartDataContext-DDSeeurb.js";import"./CategoricalChart-C0woF-xG.js";import"./getRadiusAndStrokeWidthFromDot-DiZX1Epf.js";import"./Layer-GAfpz1rX.js";import"./Curve-C-i1JEvJ.js";import"./types-By6VhsdR.js";import"./step-M4NNv8gf.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DcDDLgyI.js";import"./dataEntryStyles-CnvWZMMW.js";import"./Label-BxD6yuJn.js";import"./Text-nbccyvPv.js";import"./ZIndexLayer-Bz-3rI6H.js";import"./ActivePoints-DraILuDn.js";import"./Dot-CVniAgbW.js";import"./activeStyles-CjjQsZxQ.js";import"./useAnimationId-Br1QCPeJ.js";import"./Symbols-5qe0FIQQ.js";import"./symbol-CTKvvtw8.js";import"./ErrorBarContext-u7ewWb3i.js";import"./SetGraphicalItem-BuUJ-Yta.js";import"./ActiveShapeUtils-73ig06lN.js";import"./useEffectiveDataKey-Bu1JGuRw.js";import"./CartesianAxis-BgRe4vm_.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-Bw4VBuTZ.js";import"./uniqBy-B6NfA7mP.js";import"./iteratee-B-oEC0wI.js";import"./isArguments-D_mRQkS-.js";import"./Cross-DUc6WDKX.js";import"./Rectangle-UlLxfJdQ.js";import"./util-Dxo8gN5i.js";import"./Sector-CRTKAbE8.js";const Ke={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Oe=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
