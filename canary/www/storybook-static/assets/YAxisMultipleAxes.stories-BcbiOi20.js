import{R as t}from"./iframe-VuE8PTxv.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-ClCtJiBx.js";import{R as l}from"./zIndexSlice-CcAx_CG2.js";import{C as x}from"./ComposedChart-DIeE3kpO.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BnpGVOu_.js";import{L as a}from"./Line-CDpQuni6.js";import{X as c}from"./XAxis-BjPArd9Z.js";import{T as g}from"./Tooltip-FmJfo92S.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B8MXme8e.js";import"./get-DkFe6FfX.js";import"./Label-CHRzII4X.js";import"./Text-BbBT9jXS.js";import"./ZIndexLayer-DF7KUTj6.js";import"./index-CZAhXS4y.js";import"./index-BU_4eY9o.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CWkE3Phc.js";import"./redux-toolkit.esm-DQ6Ih-fJ.js";import"./axisSelectors-CfyGzjgE.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-T239jAvh.js";import"./tags-1ets24TJ.js";import"./Layer-CewIE0jt.js";import"./types-CPvQ9oYQ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DCvrPM6K.js";import"./index-BYO39o2F.js";import"./index-B1ztML1I.js";import"./RechartsWrapper-D6l1ngMW.js";import"./index-CQ-DRfUd.js";import"./fillDefinitions-BqsD6cQx.js";import"./CartesianChart-CMUasS6m.js";import"./chartDataContext-53xseStf.js";import"./CategoricalChart-Dgiwh1FF.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BH9jFh2c.js";import"./Rectangle-V-vNC-Fg.js";import"./useAnimationId-92hFpGkc.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-S8vzR-Ey.js";import"./tooltipContext-U4d1vnMq.js";import"./ErrorBarContext-BMQf8ZfM.js";import"./activeStyles-Bh0UHTrQ.js";import"./SetGraphicalItem-7kUUHQQF.js";import"./getZIndexFromUnknown-BU-onAIA.js";import"./useEffectiveDataKey-DBEZLmpn.js";import"./getRadiusAndStrokeWidthFromDot-v6mtIxAa.js";import"./Curve-DHEcBeoB.js";import"./step-C187Epdu.js";import"./path-BBMZd4YL.js";import"./ActivePoints-shYCu0rI.js";import"./Dot-B-5Q68Wh.js";import"./Symbols-BfWhd83n.js";import"./symbol-Da8oCdry.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-zOGkXilu.js";import"./Sector-CUlWqSbv.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
