import{r as i,R as e}from"./iframe-Ci0SbxL1.js";import{L as m}from"./LineChartArgs-C6kzjQAk.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-DLm5fxA9.js";import{R as C}from"./zIndexSlice-Dc5NTPb-.js";import{L as s}from"./Line-CfcDyQDZ.js";import{X as p}from"./XAxis-lXVpcdL_.js";import{T as c}from"./Tooltip-Bq97AsGy.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BbzhZTQk.js";import"./resolveDefaultProps-DlDdOAOd.js";import"./get-CjriyByo.js";import"./axisSelectors-Icf_7UbH.js";import"./redux-toolkit.esm-Bwgt0U7_.js";import"./index-Bf9xwcAz.js";import"./index-CDaOesY1.js";import"./polarAxisSelectors-QgW26bOF.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CJgxpDQ6.js";import"./index-DQW2z4d_.js";import"./index-CMpX3R_8.js";import"./renderedTicksSlice-CtkpaDGd.js";import"./index-LfDdl98h.js";import"./fillDefinitions-CL0bqzBS.js";import"./CartesianChart-Ca9M-EjG.js";import"./chartDataContext-BSNlWD0r.js";import"./CategoricalChart-BKLDMkO5.js";import"./getRadiusAndStrokeWidthFromDot-BpF3dnaX.js";import"./Layer-p1PR4-xs.js";import"./Curve-B9xjoc0g.js";import"./types-B-KzsPJL.js";import"./step-CabOX8bn.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-C_lEgU9m.js";import"./Label-BJgiJaqx.js";import"./Text-sjIB-M7z.js";import"./ZIndexLayer-DBMKnfZP.js";import"./ActivePoints-xVTFI9ma.js";import"./Dot-CiGWIWZx.js";import"./activeStyles-BRiCUxeh.js";import"./useAnimationId-DiF8E3eS.js";import"./Symbols-ClLVqWx0.js";import"./symbol-sbq98L93.js";import"./ErrorBarContext-FaOTdZHF.js";import"./SetGraphicalItem-DfXSrpOr.js";import"./ActiveShapeUtils-B6ie2uje.js";import"./useEffectiveDataKey-X6_5O-o9.js";import"./CartesianAxis-KXIh7UdN.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getUniqPayload-DpqffFFY.js";import"./uniqBy-BEGVuYzU.js";import"./iteratee-BVjn98sy.js";import"./isArguments-yB-y1yaH.js";import"./Cross-i7DLxXpI.js";import"./Rectangle-DFNtr00H.js";import"./util-Dxo8gN5i.js";import"./Sector-DceWDsUo.js";const we={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Ke=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
