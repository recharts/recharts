import{r as i,R as e}from"./iframe-Dg962OOE.js";import{L as m}from"./LineChartArgs-RxgmzGgS.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-BOcdAgrR.js";import{R as C}from"./zIndexSlice-NEUv1nSG.js";import{L as s}from"./Line-DUqg3sDT.js";import{X as p}from"./XAxis-B4eBpFhr.js";import{T as c}from"./Tooltip-CrHdPw_o.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-h6FxJx0I.js";import"./resolveDefaultProps-Dk372i2S.js";import"./get-cmkoey9f.js";import"./axisSelectors-DHXsc6dX.js";import"./redux-toolkit.esm-BNgRbfxm.js";import"./index-DsC_2qE7.js";import"./index-CYxIf5h3.js";import"./polarAxisSelectors-BqEi16ba.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BkEah9JZ.js";import"./index-C4iOi5-m.js";import"./index-BgHSLIrK.js";import"./renderedTicksSlice-BSynn5Xr.js";import"./index-CNAJWgRh.js";import"./fillDefinitions-DRAvggfX.js";import"./CartesianChart-CuFCngbl.js";import"./chartDataContext-DLlBwovh.js";import"./CategoricalChart-ZJNf7ers.js";import"./getRadiusAndStrokeWidthFromDot-ttyw2wX1.js";import"./Layer-CyG9CQx4.js";import"./Curve-ut59z3Ex.js";import"./types-B5Jiho_R.js";import"./step-xmw-RAxf.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-B6vsLUn3.js";import"./useAnimationId-B_p9iaPp.js";import"./dataEntryStyles-g17TAK6Z.js";import"./Label-6z6vnijk.js";import"./Text-B_LuojxQ.js";import"./ZIndexLayer-Bzv5NFAf.js";import"./ActivePoints-D3FQucVp.js";import"./Dot-NrzofYqF.js";import"./activeStyles-CNe184qR.js";import"./Symbols-Cu0ntohX.js";import"./symbol-Bqzk9znQ.js";import"./ErrorBarContext-BR_4YG5f.js";import"./SetGraphicalItem-0za3WpfG.js";import"./ActiveShapeUtils-BACljKSu.js";import"./useEffectiveDataKey-kM_jF42p.js";import"./CartesianAxis-eMhrNBLc.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-DJdwIAF1.js";import"./uniqBy-CX3wqu0J.js";import"./iteratee-DinSIdW3.js";import"./isArguments-_UahSLK6.js";import"./Cross-D5Qn4xEu.js";import"./Rectangle-BVXFvntQ.js";import"./util-Dxo8gN5i.js";import"./Sector-iCl1VkAs.js";const we={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Ke=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
