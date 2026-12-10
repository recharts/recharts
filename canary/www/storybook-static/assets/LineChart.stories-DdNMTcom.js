import{r as i,R as e}from"./iframe-DS1fZYF6.js";import{L as m}from"./LineChartArgs-CRL72UCl.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-DBHIo-4l.js";import{R as C}from"./zIndexSlice-BeXbZeGj.js";import{L as s}from"./Line-kfSEtV1f.js";import{X as p}from"./XAxis-B71-i0lc.js";import{T as c}from"./Tooltip-C7oMCrLt.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CJU5Czwl.js";import"./resolveDefaultProps-DOxrhL6E.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BQOheo3c.js";import"./redux-toolkit.esm-CyU3hPm5.js";import"./index-BN-r06z_.js";import"./index-BxwMzujP.js";import"./polarAxisSelectors-DY-bnukm.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BZ2PwgYA.js";import"./index-5sGqD_Pr.js";import"./renderedTicksSlice-BofJolw5.js";import"./index-DA1kX8uz.js";import"./fillDefinitions-ByTqjnTx.js";import"./CartesianChart-BLWRgeD2.js";import"./chartDataContext-DuhrhVf8.js";import"./CategoricalChart-l2tQF27M.js";import"./getRadiusAndStrokeWidthFromDot-DT8jewp0.js";import"./Layer-DqkZtvEx.js";import"./Curve-BDxkGL-Y.js";import"./types-B6ZDUSVk.js";import"./step-BXffZqAw.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BypsWwwr.js";import"./dataEntryStyles-PgKXvBks.js";import"./Label--l1UIQ2J.js";import"./Text-OtWBymkd.js";import"./ZIndexLayer-DO6K1oZd.js";import"./ActivePoints-DGnmgM1c.js";import"./Dot-R64criRa.js";import"./activeStyles-z-7cDiqk.js";import"./Symbols-BRXcdJDJ.js";import"./symbol-BwDd_AQu.js";import"./ErrorBarContext-plvCjCr6.js";import"./SetGraphicalItem-DbCnH6yI.js";import"./ActiveShapeUtils-BqwbUyoQ.js";import"./useEffectiveDataKey-DGqIYHM2.js";import"./CartesianAxis-CZ4zlsyU.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BiXWszls.js";import"./Rectangle-B5hr9-ZW.js";import"./util-Dxo8gN5i.js";import"./Sector-DcHE7r-g.js";const Ie={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Se=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
