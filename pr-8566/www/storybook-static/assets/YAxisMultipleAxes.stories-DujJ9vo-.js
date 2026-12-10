import{R as t}from"./iframe-DpOk1uds.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-CHbjJZdP.js";import{R as l}from"./zIndexSlice-DfFZSuZ3.js";import{C as x}from"./ComposedChart-CzxibR_g.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BmvrWLtl.js";import{L as a}from"./Line-DgIehnkI.js";import{X as c}from"./XAxis-B4h1fUQb.js";import{T as g}from"./Tooltip-CB29FzWT.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DPKLeAfk.js";import"./get-DkFe6FfX.js";import"./Label-CFwP1wSj.js";import"./Text-CPk6yvrQ.js";import"./ZIndexLayer-C2x6ttZZ.js";import"./index-dchfph7W.js";import"./index-QJBFeUJA.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-C3pXNYe3.js";import"./redux-toolkit.esm-DaKARlXo.js";import"./axisSelectors-CwjGIVdp.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DqFPhETo.js";import"./tags-1ets24TJ.js";import"./Layer-Bxtcgvwy.js";import"./types-DWibARJ5.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BCXgF-Xm.js";import"./index-D8uuI8CH.js";import"./index-Dh9UWSjL.js";import"./RechartsWrapper-Bg0lOnn9.js";import"./index-CkqLOhor.js";import"./fillDefinitions-Cw_ce5HI.js";import"./CartesianChart-uevzGr_y.js";import"./chartDataContext-BZW64Ujk.js";import"./CategoricalChart-VUpH8vDm.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CCLQ4_ti.js";import"./Rectangle-CsnSZN8d.js";import"./useAnimationId-Dz-QwnEr.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Bplg8ghV.js";import"./tooltipContext-CjdUwxVh.js";import"./ErrorBarContext-ByqWTpmf.js";import"./activeStyles-DzrHxoPR.js";import"./SetGraphicalItem-YYwGglj9.js";import"./getZIndexFromUnknown-Dcm463UG.js";import"./useEffectiveDataKey-lsKNUhT4.js";import"./getRadiusAndStrokeWidthFromDot-REedQ_R5.js";import"./Curve-T1eAvDsE.js";import"./step-B4pZ8usb.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BZ8kbjhg.js";import"./Dot-DenTnnrP.js";import"./Symbols-Cx-qYfjg.js";import"./symbol-CB4EnIrM.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DXts8bxc.js";import"./Sector-DgyTxi9i.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
