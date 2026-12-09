import{R as t}from"./iframe-B4WfrjV5.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-B4-AHb-4.js";import{R as l}from"./zIndexSlice-CWe5rCWv.js";import{C as x}from"./ComposedChart-SprGm_O2.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DJre-4p6.js";import{L as a}from"./Line-BFukzsRC.js";import{X as c}from"./XAxis-B7_PHHZk.js";import{T as g}from"./Tooltip-BY_v75Iu.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CJmHMrgT.js";import"./get-DkFe6FfX.js";import"./Label-5usoDu6Z.js";import"./Text-Dag8ZN0S.js";import"./ZIndexLayer-BwgFtwUe.js";import"./index-UNjRWFBI.js";import"./index-C9vhLp4N.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-zvW0-rq8.js";import"./redux-toolkit.esm-DHsH327o.js";import"./axisSelectors-cvDb3B3g.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-vTnq081W.js";import"./tags-1ets24TJ.js";import"./Layer-3wc27d0N.js";import"./types-BwUXfe61.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Ci86WYqC.js";import"./index-3Vg8AqYe.js";import"./index-B039vTyP.js";import"./RechartsWrapper-CtpdI4G4.js";import"./index-D8qeFt8k.js";import"./fillDefinitions-BvevSOv6.js";import"./CartesianChart-C3ss0-gY.js";import"./chartDataContext-DNGGLmMS.js";import"./CategoricalChart-qbeU0GlY.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-D_YNvkPY.js";import"./Rectangle-9ghEYqAu.js";import"./useAnimationId-DbiIv3sy.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-C1GWpz8f.js";import"./tooltipContext-CxziA7DN.js";import"./ErrorBarContext-Ny7ZfhJC.js";import"./activeStyles-5nq0w7MA.js";import"./SetGraphicalItem-BAtMz9q-.js";import"./getZIndexFromUnknown-LJvqUCIo.js";import"./useEffectiveDataKey-CcTJwG_X.js";import"./getRadiusAndStrokeWidthFromDot-B-105mTz.js";import"./Curve-CseR_iao.js";import"./step-BbZ6MB0o.js";import"./path-BBMZd4YL.js";import"./ActivePoints-C0PdZ3il.js";import"./Dot-yBVvuEgF.js";import"./Symbols-CqZMlCzu.js";import"./symbol-BdRSspEG.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Bs94lOYx.js";import"./Sector-CZghQzTS.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
