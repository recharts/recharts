import{R as t}from"./iframe-BA7QVXxN.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-Bl6GVANv.js";import{R as l}from"./zIndexSlice-D7bKUk46.js";import{C as x}from"./ComposedChart-DLjemauP.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CHv_iK7u.js";import{L as a}from"./Line-CsJ_MigH.js";import{X as c}from"./XAxis-BULU5HBQ.js";import{T as g}from"./Tooltip-CDK7ABLT.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps--2i8RZVc.js";import"./get-BEUZq02C.js";import"./Label-DR6-Bkx1.js";import"./Text-DHpvhkL_.js";import"./ZIndexLayer-s2q93Su0.js";import"./index-BOcqNRJz.js";import"./index-B9FJ5wZc.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B8UrhRk2.js";import"./redux-toolkit.esm-afpcqKSV.js";import"./axisSelectors-DltkTFPT.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CfEfi_iB.js";import"./eq-CA6iUFeE.js";import"./Layer-_jU1rCNQ.js";import"./types-DnW5PG-1.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CclRmuhF.js";import"./index-BJE1Y8ue.js";import"./index-D8uoLT-K.js";import"./RechartsWrapper-BXkkRg2P.js";import"./index-CC6ZpizU.js";import"./fillDefinitions-D7jSW3ok.js";import"./CartesianChart-C5w5tOup.js";import"./chartDataContext-BuLZY6ZL.js";import"./CategoricalChart-CpqbXFiQ.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BiGy_yfU.js";import"./Rectangle-Bem73y83.js";import"./useAnimationId-BE1tZxJY.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DAFZx3Ui.js";import"./tooltipContext-DCtRUJkl.js";import"./ErrorBarContext-Cx8Yn_fi.js";import"./activeStyles-DGkfXEZk.js";import"./SetGraphicalItem-DqL0jH5r.js";import"./getZIndexFromUnknown-hst4e31G.js";import"./useEffectiveDataKey-Chtbfbi_.js";import"./getRadiusAndStrokeWidthFromDot-C7HJOKF3.js";import"./Curve-BqxecDZ9.js";import"./step-Bv2MaE0e.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BIT9xbct.js";import"./Dot-Cpls8Ybw.js";import"./Symbols-CfVIu7XR.js";import"./symbol-DUkR3_hJ.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DKDJIReo.js";import"./Sector-LBYfkbiw.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
