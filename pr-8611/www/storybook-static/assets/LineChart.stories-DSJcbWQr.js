import{r as i,R as e}from"./iframe-BA7QVXxN.js";import{L as m}from"./LineChartArgs-BLaR67-W.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-DSRdI1fY.js";import{R as C}from"./zIndexSlice-D7bKUk46.js";import{L as s}from"./Line-CsJ_MigH.js";import{X as p}from"./XAxis-BULU5HBQ.js";import{T as c}from"./Tooltip-CDK7ABLT.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BXkkRg2P.js";import"./resolveDefaultProps--2i8RZVc.js";import"./get-BEUZq02C.js";import"./axisSelectors-DltkTFPT.js";import"./redux-toolkit.esm-afpcqKSV.js";import"./index-BOcqNRJz.js";import"./index-B9FJ5wZc.js";import"./polarAxisSelectors-B8UrhRk2.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BJE1Y8ue.js";import"./index-D8uoLT-K.js";import"./renderedTicksSlice-CclRmuhF.js";import"./index-CC6ZpizU.js";import"./fillDefinitions-D7jSW3ok.js";import"./CartesianChart-C5w5tOup.js";import"./chartDataContext-BuLZY6ZL.js";import"./CategoricalChart-CpqbXFiQ.js";import"./getRadiusAndStrokeWidthFromDot-C7HJOKF3.js";import"./Layer-_jU1rCNQ.js";import"./Curve-BqxecDZ9.js";import"./types-DnW5PG-1.js";import"./step-Bv2MaE0e.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BE1tZxJY.js";import"./dataEntryStyles-BiGy_yfU.js";import"./Label-DR6-Bkx1.js";import"./Text-DHpvhkL_.js";import"./ZIndexLayer-s2q93Su0.js";import"./ActivePoints-BIT9xbct.js";import"./Dot-Cpls8Ybw.js";import"./activeStyles-DGkfXEZk.js";import"./Symbols-CfVIu7XR.js";import"./symbol-DUkR3_hJ.js";import"./ErrorBarContext-Cx8Yn_fi.js";import"./SetGraphicalItem-DqL0jH5r.js";import"./ActiveShapeUtils-DAFZx3Ui.js";import"./useEffectiveDataKey-Chtbfbi_.js";import"./CartesianAxis-CfEfi_iB.js";import"./eq-CA6iUFeE.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DKDJIReo.js";import"./Rectangle-Bem73y83.js";import"./util-Dxo8gN5i.js";import"./Sector-LBYfkbiw.js";const Ie={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Se=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
