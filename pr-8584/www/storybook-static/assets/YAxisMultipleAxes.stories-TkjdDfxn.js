import{R as t}from"./iframe-uwDW6NoI.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-C6rNEHkp.js";import{R as l}from"./zIndexSlice-DoAMPkgv.js";import{C as x}from"./ComposedChart-nEJLS21v.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CARlVq8i.js";import{L as a}from"./Line-DIasQ4JH.js";import{X as c}from"./XAxis-nnzbLD9S.js";import{T as g}from"./Tooltip-BBRYrUaE.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-ulGqHn6N.js";import"./get-DkFe6FfX.js";import"./Label-BB6Z9AnJ.js";import"./Text-D8iqXnIf.js";import"./ZIndexLayer-C3saCtSp.js";import"./index-No_Qmxcw.js";import"./index-BW1VW1HC.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Cc5TwOFZ.js";import"./redux-toolkit.esm-k-1BBv53.js";import"./axisSelectors-CU7xrWSf.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CvEFoCYh.js";import"./tags-1ets24TJ.js";import"./Layer-BjEcGSh2.js";import"./types-BN6Q_LNh.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Bygg8jKB.js";import"./index-BYiNC_lx.js";import"./index-BR6sEV9u.js";import"./RechartsWrapper-BbgbFK98.js";import"./index-vM6wvTgt.js";import"./fillDefinitions-Bp1tktpD.js";import"./CartesianChart-CDpKUAYw.js";import"./chartDataContext-BJavY9tC.js";import"./CategoricalChart-BiIeYl5a.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-tXAuLrNF.js";import"./Rectangle-BHne0auA.js";import"./useAnimationId-CRu7IZLI.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CsgE729s.js";import"./tooltipContext-kfj9Pity.js";import"./ErrorBarContext-BtS8vzkd.js";import"./activeStyles-DYE_jiaq.js";import"./SetGraphicalItem-LUugLiDy.js";import"./getZIndexFromUnknown-BOvNrJY0.js";import"./useEffectiveDataKey-ClOkgdKX.js";import"./getRadiusAndStrokeWidthFromDot-Cp_RiBbj.js";import"./Curve-hLUXsxoG.js";import"./step-DZ-x1eB9.js";import"./path-BBMZd4YL.js";import"./ActivePoints-B5xS_w82.js";import"./Dot-Dd96e_K-.js";import"./Symbols-mVWgwi2D.js";import"./symbol-CE_Ir_IW.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-z6bAc3Cu.js";import"./Sector-C2OqH1qq.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Kt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <article style={{
      display: 'flex',
      flexDirection: 'column'
    }}>
        <div style={{
        width: '100%'
      }}>
          <ResponsiveContainer width="100%" height={500}>
            <ComposedChart data={pageData}>
              <Bar dataKey="pv" fill="red" yAxisId="right" />
              <Bar dataKey="uv" fill="red" yAxisId="right-mirror" />
              <Line dataKey="amt" fill="green" yAxisId="left" />
              <Line dataKey="amt" fill="green" yAxisId="left-mirror" />

              <XAxis padding={{
              left: 50,
              right: 50
            }} dataKey="name" scale="band" />
              <YAxis {...args} yAxisId="left" orientation="left" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="left-mirror" orientation="left" mirror tickCount={8} />
              <YAxis {...args} yAxisId="right" orientation="right" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="right-mirror" orientation="right" mirror tickCount={20} />

              <Tooltip />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <h4>
          {\`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element\`}
        </h4>
      </article>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Kt as __namedExportsOrder,vt as default};
