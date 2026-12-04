import{R as e}from"./iframe-BZvJ1PM7.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-TRIdngzh.js";import{R as h}from"./zIndexSlice-C-GiFEVG.js";import{C as g}from"./ComposedChart-DJ6gHs6P.js";import{L as x}from"./Line-Cwx5u5_x.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DH-Qleto.js";import{T as V}from"./Tooltip-CNHcAUhF.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DGmd7J6b.js";import"./get-cmkoey9f.js";import"./CartesianAxis-DPvYgiCW.js";import"./Layer-Dnf8nPwn.js";import"./Text-FmpLt8Cr.js";import"./ZIndexLayer-hL0SmK00.js";import"./index-BtXYmnGB.js";import"./index-BUuvhhVH.js";import"./Label-BoVTj495.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B7OhplEi.js";import"./redux-toolkit.esm-BDtH1X8R.js";import"./types-WVK27M0H.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-qxrocVJv.js";import"./index-DlsOTnqa.js";import"./index-Dn9O9r4e.js";import"./isBuffer-4us00J3R.js";import"./axisSelectors-DSTvNXje.js";import"./RechartsWrapper-Dk-HdjXm.js";import"./index-Bax8DsWb.js";import"./fillDefinitions-B2BAUBhN.js";import"./CartesianChart-Dvkb8LSg.js";import"./chartDataContext-DO502E5z.js";import"./CategoricalChart-BKvy85zs.js";import"./getRadiusAndStrokeWidthFromDot-BoIK2xZ1.js";import"./Curve-CrIk8KNx.js";import"./step-DMsw7KKb.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-BF8isBFK.js";import"./dataEntryStyles-oXX26DHp.js";import"./ActivePoints-Buy9VTzA.js";import"./Dot-Df-7l-O2.js";import"./activeStyles-DsjY3PjB.js";import"./useAnimationId-Dbyj16JX.js";import"./Symbols-C1xQBc83.js";import"./symbol-D_Ma09Cd.js";import"./ErrorBarContext-CzHdDCLf.js";import"./SetGraphicalItem-BnmO-A6A.js";import"./ActiveShapeUtils-BJGYi4fc.js";import"./useEffectiveDataKey-C1IiMlcY.js";import"./getUniqPayload-Bh8OwQM6.js";import"./uniqBy-CbH-PTF7.js";import"./iteratee-CI_qFSmI.js";import"./isArguments-D_mRQkS-.js";import"./Cross-D3fKzxWB.js";import"./Rectangle-CD-fMCpS.js";import"./util-Dxo8gN5i.js";import"./Sector-CopAoZG1.js";const Pt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},jt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
  ...StoryTemplate,
  parameters: {
    controls: {
      include: ['type', 'scale', 'domain', 'data']
    }
  },
  argTypes: {
    scale: {
      options: [undefined, 'auto', 'ordinal', 'time', 'point', 'linear'],
      control: {
        type: 'radio'
      }
    },
    type: {
      options: [undefined, 'category', 'number'],
      control: {
        type: 'radio'
      }
    }
  }
}`,...(u=(l=i.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};var d,f,y;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  ...StoryTemplate,
  render: (args: Args) => {
    const timeValues = args.data.map(row => row.x);
    // The d3 scaleTime domain requires numeric values
    const numericValues = timeValues.map(time => time.valueOf());
    // With .nice() we extend the domain nicely.
    const timeScale = scaleTime().domain([Math.min(...numericValues), Math.max(...numericValues)]).nice();
    const xAxisArgs: XAxisProps = {
      domain: timeScale.domain().map(date => date.valueOf()),
      // @ts-expect-error we need to wrap the d3 scales in unified interface
      scale: timeScale,
      type: 'number',
      ticks: timeScale.ticks(5).map(date => date.valueOf()),
      tickFormatter: multiFormat
    };
    return <ResponsiveContainer width="100%" height={400}>
        <ComposedChart data={timeData} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }}>
          <XAxis dataKey="x" {...args} {...xAxisArgs} />
          <Line dataKey="y" />
          <Tooltip />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  parameters: {
    controls: {
      include: ['data']
    }
  }
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{i as DefaultBehaviour,a as WithD3Scale,jt as __namedExportsOrder,Pt as default};
