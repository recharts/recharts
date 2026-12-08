import{r as i,R as e}from"./iframe-CzBEbYhj.js";import{L as m}from"./LineChartArgs-RxgmzGgS.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-HsRPonXM.js";import{R as C}from"./zIndexSlice-Bf3bXajj.js";import{L as s}from"./Line-BlzgJKhL.js";import{X as p}from"./XAxis-BqnOV5Rw.js";import{T as c}from"./Tooltip-D0nTLZP7.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DBbqsWe5.js";import"./resolveDefaultProps-Bo0t7wWm.js";import"./get-cmkoey9f.js";import"./axisSelectors-CdiUpbI0.js";import"./redux-toolkit.esm-PZpQY1KK.js";import"./index-D4Tw54oW.js";import"./index-TuTZFmRt.js";import"./polarAxisSelectors-CB_oOTX-.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DakjNN4B.js";import"./index-By-L_dUL.js";import"./index-0IIa88Vj.js";import"./renderedTicksSlice-BDGSNRca.js";import"./index-BMa8RP32.js";import"./fillDefinitions-Bz05taga.js";import"./CartesianChart-fNBdGPzw.js";import"./chartDataContext-DH-BeFvI.js";import"./CategoricalChart-DL195hTi.js";import"./getRadiusAndStrokeWidthFromDot-DbSByd9n.js";import"./Layer-bIqPQFBm.js";import"./Curve-CCN6jEkF.js";import"./types-Bs3UE4sH.js";import"./step-CoWKRSyU.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DMEsvxre.js";import"./useAnimationId-BoCQ-5uY.js";import"./dataEntryStyles-BP3G2PHI.js";import"./Label-Be2vFfQW.js";import"./Text-D-4YgFhn.js";import"./ZIndexLayer-yvl452b0.js";import"./ActivePoints-D0vc4miW.js";import"./Dot-6xhl20bg.js";import"./activeStyles-BzjAMXix.js";import"./Symbols-dof-vXoy.js";import"./symbol-Dr9m12Jp.js";import"./ErrorBarContext-CiD5pDFZ.js";import"./SetGraphicalItem-CSEy3c6g.js";import"./ActiveShapeUtils-BweuAsCT.js";import"./useEffectiveDataKey-C0ddQlJl.js";import"./CartesianAxis-CQuPKPO-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Ba3y0BIV.js";import"./uniqBy-D3c0qU_E.js";import"./iteratee-9wGqPuo8.js";import"./isArguments-B4od1vDN.js";import"./Cross-L4wOt-NW.js";import"./Rectangle-B-NXUltK.js";import"./util-Dxo8gN5i.js";import"./Sector-B4NhtB06.js";const we={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Ke=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
