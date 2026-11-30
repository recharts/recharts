import{r as i,R as e}from"./iframe-De6ixBlQ.js";import{L as m}from"./LineChartArgs-C6kzjQAk.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-An4nJ3fp.js";import{R as C}from"./zIndexSlice-CPUpv7mz.js";import{L as s}from"./Line-CvdyVzUR.js";import{X as p}from"./XAxis-CuocypRp.js";import{T as c}from"./Tooltip-B-3VXZHB.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BGaVVsOx.js";import"./resolveDefaultProps-CxtH85yf.js";import"./get-CjriyByo.js";import"./axisSelectors-CIJ_M7Ag.js";import"./redux-toolkit.esm-C6GANHpM.js";import"./index-a7LkD3TA.js";import"./index-COXk3YXK.js";import"./polarAxisSelectors-DKVk6D_7.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-tr8OMB99.js";import"./index-ClmbjtjF.js";import"./index-Ckzvqs9s.js";import"./renderedTicksSlice-B1QMItVY.js";import"./index-BEwZwLoB.js";import"./fillDefinitions-CeYlGS3E.js";import"./CartesianChart-BSKbGFvw.js";import"./chartDataContext-Cks4JwNB.js";import"./CategoricalChart-IrJt1uCU.js";import"./getRadiusAndStrokeWidthFromDot-BsvLm7xT.js";import"./Layer-CXOHQknq.js";import"./Curve-WaAczhUF.js";import"./types-7n56HYB-.js";import"./step-V-WsPLN1.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-BUEC4QAa.js";import"./dataEntryStyles-D6fFmwbe.js";import"./Label-CR2EuxdA.js";import"./Text-BNoMOoec.js";import"./ZIndexLayer-B70XrTLG.js";import"./ActivePoints-BgPGY9lH.js";import"./Dot-DvGQ7gao.js";import"./activeStyles-CWYsPoZO.js";import"./useAnimationId-CacLCVJo.js";import"./Symbols-kEG3Znr-.js";import"./symbol-CIjqThw7.js";import"./ErrorBarContext-f7iQY3YH.js";import"./SetGraphicalItem-CZKnDe4J.js";import"./ActiveShapeUtils-BbzGabfA.js";import"./useEffectiveDataKey-Det62Cri.js";import"./CartesianAxis-D3BxLFpk.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getUniqPayload-7k8_NsA6.js";import"./uniqBy-DbYN9fc3.js";import"./iteratee-DBHIDl8b.js";import"./isArguments-yB-y1yaH.js";import"./Cross-UsTqut-V.js";import"./Rectangle-CS-BDfMF.js";import"./util-Dxo8gN5i.js";import"./Sector-B_bZzfku.js";const Ke={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Oe=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
