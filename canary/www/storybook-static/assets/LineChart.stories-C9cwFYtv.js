import{r as i,R as e}from"./iframe-CvifQDQa.js";import{L as m}from"./LineChartArgs-CRL72UCl.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-RJR0hY5S.js";import{R as C}from"./zIndexSlice-74eU9NoM.js";import{L as s}from"./Line-OgwabYku.js";import{X as p}from"./XAxis-oUSHurYG.js";import{T as c}from"./Tooltip-C52DsAXC.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BsWbf1kN.js";import"./resolveDefaultProps-DvPHE4d3.js";import"./get-DleaNqK5.js";import"./axisSelectors-DIsV9_Vo.js";import"./redux-toolkit.esm-E3yut_6-.js";import"./index-CMpQ1vlw.js";import"./index-CrPCct7N.js";import"./polarAxisSelectors-sRSZFFXk.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Dp9n7DnG.js";import"./index-CB9zcqbk.js";import"./renderedTicksSlice-BfJFkb10.js";import"./index-BaZE-q13.js";import"./fillDefinitions-DYDI8_8a.js";import"./CartesianChart-BS1sWc5K.js";import"./chartDataContext-D61CwNQ4.js";import"./CategoricalChart-nDgxYejw.js";import"./getRadiusAndStrokeWidthFromDot-DOR7qPOM.js";import"./Layer-C6rakRxB.js";import"./Curve-BEPOSM9I.js";import"./types-BDNY6RKp.js";import"./step-CebboFBM.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-wbIrS5Yx.js";import"./useAnimationId-BBxDrCxb.js";import"./dataEntryStyles-CxuIHReC.js";import"./Label-BF_MPhc4.js";import"./Text-g59fmG5K.js";import"./ZIndexLayer-B5w1Wv10.js";import"./ActivePoints-K1d_AK54.js";import"./Dot-DAQ6mSBh.js";import"./activeStyles-DGNWfWbg.js";import"./Symbols-CulKfJwl.js";import"./symbol-DmU1Aifd.js";import"./ErrorBarContext-DdNKW845.js";import"./SetGraphicalItem-DAg0iXRd.js";import"./ActiveShapeUtils-CloLlVOZ.js";import"./useEffectiveDataKey-Bgmku48_.js";import"./CartesianAxis-D0RV0HdP.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Cvv0vwFw.js";import"./Rectangle-CcywIyRQ.js";import"./util-Dxo8gN5i.js";import"./Sector-Ch1HA1F7.js";const Ie={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Se=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
