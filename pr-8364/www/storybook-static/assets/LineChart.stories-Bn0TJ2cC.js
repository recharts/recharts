import{r as i,R as e}from"./iframe-DuMxf9BY.js";import{L as m}from"./LineChartArgs-C6kzjQAk.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-DQNfUMT3.js";import{R as C}from"./zIndexSlice-CtOIE1U8.js";import{L as s}from"./Line-BJVvSo2y.js";import{X as p}from"./XAxis-BQEX7Eb-.js";import{T as c}from"./Tooltip-BDdh3oSG.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-C5vdSHEx.js";import"./resolveDefaultProps-CK4iQddl.js";import"./get-CjriyByo.js";import"./axisSelectors-D5Ld9rmy.js";import"./redux-toolkit.esm-BPxyyJTz.js";import"./index-DzqZ1elj.js";import"./index-DywGz7TY.js";import"./polarAxisSelectors-DadAlXDW.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-_P-Pys1I.js";import"./index-BEl0MBt4.js";import"./index-B5Ovd9Ki.js";import"./renderedTicksSlice-7usQayk8.js";import"./index-B7kVI2xe.js";import"./fillDefinitions-WYlMe_e0.js";import"./CartesianChart-CSyqtLKV.js";import"./chartDataContext-CeM8A8ww.js";import"./CategoricalChart-1FYAWTXq.js";import"./getRadiusAndStrokeWidthFromDot-Cm8UvGEP.js";import"./Layer-D6B-iLdp.js";import"./Curve-DalYyCuj.js";import"./types-DmtJJIng.js";import"./step-WbNxn5gT.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-BNsRy4Lz.js";import"./dataEntryStyles-7WQm50HX.js";import"./Label-BugEkvzf.js";import"./Text-BVsc4lxU.js";import"./ZIndexLayer-vAyOg9EV.js";import"./ActivePoints-CRgsREGI.js";import"./Dot-DVBThuAR.js";import"./activeStyles-B2xcGa0r.js";import"./useAnimationId-BJ20lCOO.js";import"./Symbols-9jsnh-Qa.js";import"./symbol-C3zVZtv7.js";import"./ErrorBarContext-B49eFaYH.js";import"./SetGraphicalItem-CV0NODno.js";import"./ActiveShapeUtils-IhmV4lJT.js";import"./useEffectiveDataKey-CTrAJkQ-.js";import"./CartesianAxis-DybUcu3E.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getUniqPayload-CatmFEZM.js";import"./uniqBy-wDy1V_Vp.js";import"./iteratee-C5lS4Zpo.js";import"./isArguments-yB-y1yaH.js";import"./Cross-DVUCNnQ9.js";import"./Rectangle-R1hEJ9AX.js";import"./util-Dxo8gN5i.js";import"./Sector-CPg1aOHd.js";const Ke={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Oe=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
