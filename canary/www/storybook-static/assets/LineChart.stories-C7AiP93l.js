import{r as i,R as e}from"./iframe-BwQOarCv.js";import{L as m}from"./LineChartArgs-RxgmzGgS.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-SsvadCwu.js";import{R as C}from"./zIndexSlice-Dw5N3AN7.js";import{L as s}from"./Line-CPROUJhl.js";import{X as p}from"./XAxis-CevTrBW2.js";import{T as c}from"./Tooltip-BwscyU-E.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-ZKGx2Be-.js";import"./resolveDefaultProps-Bx5dLy4a.js";import"./get-cmkoey9f.js";import"./axisSelectors-B1g_DgmO.js";import"./redux-toolkit.esm-Bz3WqsIG.js";import"./index-DZX0PkU2.js";import"./index-CUmGdJzJ.js";import"./polarAxisSelectors-8PpXjLl6.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DkR5cJLM.js";import"./index-CiXu6xax.js";import"./index-D2DVivOI.js";import"./renderedTicksSlice-BTCWNy8m.js";import"./index-Dd2SPGDS.js";import"./fillDefinitions-CCfZQ-Oi.js";import"./CartesianChart-B2nouMak.js";import"./chartDataContext-BQ8bDq42.js";import"./CategoricalChart-BcKoAFGB.js";import"./getRadiusAndStrokeWidthFromDot-CfEuORWj.js";import"./Layer-Bfpsqvb2.js";import"./Curve-Bs7t380Q.js";import"./types-B8wmtQCx.js";import"./step-B8gwyJaf.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DLvt9NOd.js";import"./dataEntryStyles-BjsaDCbp.js";import"./Label-BgdCedIs.js";import"./Text-DlYv3p5K.js";import"./ZIndexLayer-jiKm3yDu.js";import"./ActivePoints-BYZyCHCH.js";import"./Dot-zd0Jd3Ei.js";import"./activeStyles-BHTDgQf2.js";import"./useAnimationId-AEwmDJvP.js";import"./Symbols-BOmJ2-in.js";import"./symbol-D7yRlBom.js";import"./ErrorBarContext-i5NFgtoo.js";import"./SetGraphicalItem-CI9CO3TK.js";import"./ActiveShapeUtils-nFRmjEdz.js";import"./useEffectiveDataKey-D-0QygB5.js";import"./CartesianAxis-CTh8HA1o.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-Bhhtmnqm.js";import"./uniqBy-C2aaBWNz.js";import"./iteratee-CvNH5g4c.js";import"./isArguments-D_mRQkS-.js";import"./Cross-BSZZpyNB.js";import"./Rectangle-0bmBOvUN.js";import"./util-Dxo8gN5i.js";import"./Sector-DrgqsU5K.js";const Ke={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Oe=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
