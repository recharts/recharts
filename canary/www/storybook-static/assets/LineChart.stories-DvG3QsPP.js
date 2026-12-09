import{r as i,R as e}from"./iframe-DQOAmXcU.js";import{L as m}from"./LineChartArgs-CRL72UCl.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-B1iWQUhi.js";import{R as C}from"./zIndexSlice-BHxdG0eD.js";import{L as s}from"./Line-Cz38aOy5.js";import{X as p}from"./XAxis-BrWJJEch.js";import{T as c}from"./Tooltip-B3VTeW_H.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BEWF1752.js";import"./resolveDefaultProps-B36aOpjU.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BT-_KfjJ.js";import"./redux-toolkit.esm-DHi559Pz.js";import"./index-Bzs-kuJs.js";import"./index-DCeX_EH2.js";import"./polarAxisSelectors-pHCjWMvw.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BRZIKywi.js";import"./index-Bn8UlDe2.js";import"./renderedTicksSlice-Nls2OtQr.js";import"./index-FMe3nULd.js";import"./fillDefinitions-CQt3Rc5G.js";import"./CartesianChart-0sc2YReA.js";import"./chartDataContext-CMgHhmbr.js";import"./CategoricalChart-BuZJy4dw.js";import"./getRadiusAndStrokeWidthFromDot-Bn6FzhqG.js";import"./Layer-BIWco3kD.js";import"./Curve-DreFIyA4.js";import"./types-BOdBD7e1.js";import"./step-BjBnqLFZ.js";import"./path-BBMZd4YL.js";import"./useAnimationId-D9ahEs-A.js";import"./dataEntryStyles-CQC13_2Y.js";import"./Label-D0fHQ6cG.js";import"./Text-Bl7kUhCJ.js";import"./ZIndexLayer-Bdn-CnyY.js";import"./ActivePoints-C8I9oozQ.js";import"./Dot-B0H0K0ZE.js";import"./activeStyles-DLfxCB_O.js";import"./Symbols-QNsmNUjk.js";import"./symbol-hvNUsktF.js";import"./ErrorBarContext-CsSCJ5oZ.js";import"./SetGraphicalItem-DcgUhPHu.js";import"./ActiveShapeUtils-BFGOqC07.js";import"./useEffectiveDataKey-BOhWbaMf.js";import"./CartesianAxis-BD7qqN2e.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Cy4wWvCm.js";import"./Rectangle-D4XI6_r-.js";import"./util-Dxo8gN5i.js";import"./Sector-Dg4oi0SR.js";const Ie={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Se=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
